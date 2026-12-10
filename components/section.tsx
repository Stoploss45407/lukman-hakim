import type { ReactNode } from 'react'

export function Section({
  id,
  label,
  title,
  children,
}: {
  id: string
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 border-t border-border py-16 md:py-20"
    >
      <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {label}
          </p>
          <h2
            id={`${id}-title`}
            className="text-2xl font-semibold tracking-tight text-balance"
          >
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
