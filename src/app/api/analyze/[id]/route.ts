import { NextRequest } from "next/server";
import { getAnalysisById } from "@/lib/analyses";
import { PIPELINE_STAGES } from "@/lib/pipeline";

export const runtime = "nodejs";

// SSE endpoint that streams pipeline stages with status lines.
// Stages emit:  start → statusLine* → complete
// Plus a one-time mid-flow ambiguity question after stage "parse".

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const analysis = getAnalysisById(id);
  if (!analysis) {
    return new Response("not found", { status: 404 });
  }

  const founderHint = analysis.founders[0]?.name === "Founder name not disclosed in deck"
    ? "(name not in deck — searching by company)"
    : analysis.founders[0]?.name ?? "(unknown)";

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(encoder.encode(`event: ${event}\n`));
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

      try {
        send("meta", {
          companyName: analysis.companyName,
          totalStages: PIPELINE_STAGES.length,
        });

        for (let i = 0; i < PIPELINE_STAGES.length; i++) {
          const stage = PIPELINE_STAGES[i];
          send("stage_start", { index: i, id: stage.id, label: stage.label, description: stage.description });

          const lines = stage.statusLines({
            companyName: analysis.companyName,
            founderHint,
            sector: analysis.sector,
          });
          const perLine = Math.max(220, Math.floor(stage.durationMs / Math.max(lines.length, 1)));
          for (const line of lines) {
            await wait(perLine);
            send("status_line", { index: i, line });
          }

          // Fire ambiguity question once, after parsing stage,
          // ONLY when the deck did not name the founder.
          if (
            stage.id === "parse" &&
            analysis.founders[0]?.name === "Founder name not disclosed in deck"
          ) {
            await wait(400);
            send("ambiguity", {
              question:
                "I could not find the founder's name in the deck — slide 11 mentions 'Strategic Management from Babson College, family legacy with industry backing' but no name is given. Proceeding with research keyed to company name and described background. Confirm to continue.",
            });
            await wait(2200);
            send("ambiguity_resolved", { resolution: "Auto-confirmed — proceeding with company-keyed research." });
          }

          send("stage_complete", { index: i, id: stage.id });
        }

        send("done", { analysisId: id });
      } catch (err) {
        send("error", { message: err instanceof Error ? err.message : "stream error" });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
