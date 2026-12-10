import { GraduationCap, Mail } from 'lucide-react'
import { profile } from '@/lib/profile'
import { Section } from '@/components/section'
import { GithubIcon } from '@/components/ui/github-icon'

export function About() {
  return (
    <Section id="about" label="About" title="Who I am">
      <div className="flex flex-col gap-6">
        {profile.about.map((paragraph, index) => (
          <p
            key={index}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Work">
      <div className="flex flex-col gap-6">
        {profile.roles.map((role) => (
          <article key={role.title} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-foreground">{role.title}</h3>
                <p className="font-mono text-sm text-muted-foreground">{role.period}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-border pt-5">
              {role.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <span className="text-2xl font-semibold text-foreground">{metric.value}</span>
                  <span className="font-mono text-xs text-muted-foreground">{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Platforms
              </h4>
              <ul className="flex flex-wrap gap-2">
                {profile.platforms.map((platform) => (
                  <li
                    key={platform}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm"
                  >
                    {platform}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="Technical">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {profile.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-xl border border-border bg-card px-4 py-5 text-center font-mono text-sm font-medium"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" label="Education" title="Degree">
      <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <GraduationCap className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">S1 Computer Science</h3>
          <p className="text-muted-foreground">{profile.education.school}</p>
        </div>
      </div>
    </Section>
  )
}

export function Languages() {
  return (
    <Section id="languages" label="Languages" title="Spoken">
      <ul className="grid gap-3 sm:grid-cols-2">
        {profile.languages.map((language) => (
          <li
            key={language.name}
            className="flex items-center justify-between rounded-2xl border border-border bg-card p-6"
          >
            <span className="font-semibold">{language.name}</span>
            <span className="rounded-full bg-verified px-3 py-1 font-mono text-xs text-verified-foreground">
              {language.level}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Contact() {
  const links = [
    {
      href: `mailto:${profile.email}`,
      label: 'Email',
      value: profile.email,
      icon: Mail,
      external: false,
    },
    {
      href: profile.github.href,
      label: 'GitHub',
      value: profile.github.label,
      icon: GithubIcon,
      external: true,
    },
  ]
  return (
    <Section id="contact" label="Contact" title="Say hello">
      <div className="flex flex-col gap-6">
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Reach out by email or find me on GitHub.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {links.map(({ href, label, value, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className="truncate font-medium group-hover:text-primary">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
