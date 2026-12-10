import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import {
  About,
  Contact,
  Education,
  Experience,
  Languages,
  Skills,
} from '@/components/profile-sections'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Languages />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl justify-center px-6 py-8 font-mono text-xs text-muted-foreground">
          <p className="text-center">{'© 2026 Lukman Hakim — AI Data Trainer & RLHF Evaluator'}</p>
        </div>
      </footer>
    </div>
  )
}
