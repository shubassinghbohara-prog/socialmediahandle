import type { PostStatus } from '../types'

const labels: Record<PostStatus, string> = {
  draft: 'Draft',
  scheduled: 'Scheduled',
  published: 'Published',
  failed: 'Failed',
}

export function StatusBadge({ status }: { status: PostStatus }) {
  return <span className={`status-badge ${status}`}>{labels[status]}</span>
}
