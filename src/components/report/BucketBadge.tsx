import { Bucket, BUCKET_LABELS } from "@/lib/types";

export function BucketBadge({ bucket }: { bucket: Bucket }) {
  return <span className={`bucket bucket-${bucket}`}>{BUCKET_LABELS[bucket]}</span>;
}
