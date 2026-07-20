export default function CompletionRing({ completed, total }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="ring" role="img" aria-label={`${pct} percent of tasks completed`}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle className="ring__track" cx="70" cy="70" r={radius} strokeWidth="10" fill="none" />
        <circle
          className="ring__progress"
          cx="70"
          cy="70"
          r={radius}
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
        />
      </svg>
      <div className="ring__center">
        <span className="ring__pct">{pct}%</span>
        <span className="ring__caption">cleared</span>
      </div>
    </div>
  )
}
