"use client";

import { useEffect, useState } from "react";
import { getProfile } from "@/lib/storage";
import { VCProfile } from "@/lib/types";
import { ACCEL_PROFILE } from "@/lib/profile";

export default function ProfilePage() {
  const [profile, setProfile] = useState<VCProfile>(ACCEL_PROFILE);

  useEffect(() => {
    setProfile(getProfile());
  }, []);

  return (
    <div className="px-10 py-10 max-w-5xl">
      <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-2">
        VC Profile
      </div>
      <h1 className="text-[28px] font-semibold tracking-tight">{profile.firmName}</h1>
      <p className="text-[14px] text-[var(--text-muted)] mt-1.5 mb-8 max-w-2xl">
        Your investment thesis personalizes every analysis Jarvis produces. Jarvis
        weighs every recommendation against this profile.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-3">
        <Field label="Partner" value={profile.partnerName} />
        <Field label="Role" value={profile.role} />
        <Field label="Ownership Target" value={profile.ownershipTarget} />
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <Field label="Stage Focus" value={profile.stageFocus.join(", ")} />
        <Field label="Check Range" value={`${profile.checkSize.min} – ${profile.checkSize.max}`} />
        <Field label="Sweet Spot" value={profile.checkSize.sweetSpot} />
      </div>

      <Section title="Investment Thesis">
        <p className="text-[14px] leading-relaxed text-[var(--text)]">{profile.thesis}</p>
      </Section>

      <Section title="Anti-Thesis">
        <p className="text-[14px] leading-relaxed text-[var(--text)]">{profile.antiThesis}</p>
      </Section>

      <Section title="Sectors">
        <div className="space-y-3">
          <SectorRow label="Yes" tone="positive" items={profile.sectors.yes} />
          <SectorRow label="Opportunistic" tone="neutral" items={profile.sectors.opportunistic} />
          <SectorRow label="No" tone="negative" items={profile.sectors.no} />
        </div>
      </Section>

      <Section title="Geographies">
        <div className="flex flex-wrap gap-2">
          {profile.geographies.map((g) => (
            <span key={g} className="px-2.5 py-1 bg-[var(--bg-hover)] border border-[var(--border)] rounded text-[12px] mono">
              {g}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Decision Style">
        <p className="text-[14px] text-[var(--text)]">{profile.decisionStyle}</p>
      </Section>

      <Section title="Portfolio Examples">
        <p className="text-[14px] text-[var(--text)]">{profile.portfolioExamples}</p>
      </Section>

      <Section title="What Makes You Pass">
        <p className="text-[14px] leading-relaxed text-[var(--text)]">{profile.whatMakesYouPass}</p>
      </Section>

      <div className="text-[11px] mono uppercase tracking-wider text-[var(--text-dim)] mt-10">
        Profile editing ships in Phase 10 polish · For demo, pre-loaded with Accel's public thesis.
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="card px-4 py-3">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">{label}</div>
      <div className="text-[13px] mt-1 font-medium">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5 mb-3">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-3">{title}</div>
      {children}
    </div>
  );
}

function SectorRow({ label, tone, items }: { label: string; tone: "positive" | "neutral" | "negative"; items: string[] }) {
  const colors = {
    positive: "text-[var(--accent)] border-[var(--accent)]/30 bg-[var(--accent-dim)]/40",
    neutral: "text-[var(--warn)] border-[var(--warn)]/30 bg-[var(--warn)]/10",
    negative: "text-[var(--danger)] border-[var(--danger)]/30 bg-[var(--danger)]/10",
  };
  return (
    <div>
      <div className="text-[11px] mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((s) => (
          <span key={s} className={`px-2 py-0.5 border rounded text-[11px] ${colors[tone]}`}>{s}</span>
        ))}
      </div>
    </div>
  );
}
