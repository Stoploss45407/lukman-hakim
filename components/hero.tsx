import { ArrowRight, Mail } from 'lucide-react'
import { profile } from '@/lib/profile'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="py-16 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-verified px-3 py-1 font-mono text-xs text-verified-foreground">
            <span className="size-1.5 rounded-full bg-verified-foreground" aria-hidden="true" />
            Evaluating since {profile.since}
          </p>
          <h1
            id="hero-title"
            className="text-5xl font-semibold tracking-tight text-balance md:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            {profile.role} since {profile.since} — around 3,000 tasks evaluated
            with about 90% QA accuracy across 8+ platforms.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
            >
              Get in touch
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>
        <EvaluationCard />
      </div>
    </section>
  )
}

function EvaluationCard() {
  const rows = [
    { key: 'role', value: 'AI Data Trainer · RLHF' },
    { key: 'since', value: String(profile.since) },
    { key: 'tasks_evaluated', value: profile.tasks },
    { key: 'qa_accuracy', value: profile.accuracy },
    { key: 'platforms', value: `${profile.platforms.length}+` },
  ]
  return (
    <figure
      className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700"
      aria-label="Evaluator summary"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">evaluator.profile</span>
        <span className="rounded-md bg-verified px-2 py-0.5 font-mono text-xs text-verified-foreground">
          QA ✓
        </span>
      </div>
      <dl className="flex flex-col divide-y divide-border font-mono text-sm">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{row.key}</dt>
            <dd className="text-right font-medium text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-5">
        <div className="mb-2 flex justify-between font-mono text-xs text-muted-foreground">
          <span>QA accuracy</span>
          <span>{profile.accuracy}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
          <div className="h-full w-[90%] rounded-full bg-primary" />
        </div>
      </figcaption>
    </figure>
  )
}
