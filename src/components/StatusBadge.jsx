import { CheckCircle2, Clock } from 'lucide-react';

// Status uses an icon + text, never colour alone.
export default function StatusBadge({ status }) {
  const inProgress = status.toLowerCase().includes('progress');
  const Icon = inProgress ? Clock : CheckCircle2;
  return (
    <span className={`badge ${inProgress ? 'badge-progress' : 'badge-done'}`}>
      <Icon aria-hidden="true" />
      {status}
    </span>
  );
}
