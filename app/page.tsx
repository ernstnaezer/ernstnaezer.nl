import Image from 'next/image'
import { campaign, demos, links, photos, talks, work } from './content'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
      <h2 className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">{title}</h2>
      {children}
    </section>
  )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-white"
    >
      {children}
    </a>
  )
}

export default function Home() {
  return (
    <main>
      <header className="relative flex min-h-[100svh] items-end">
        <Image
          src="/e-lvl-019.jpeg"
          alt="Open blue doors in an abandoned building, Hasard de Cheratte"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
        <div className="relative mx-auto w-full max-w-5xl px-6 pb-16 sm:pb-24">
          <Image
            src="/ernst-naezer.jpg"
            alt="Portrait of Ernst Naezer"
            width={512}
            height={512}
            priority
            className="mb-6 h-28 w-28 rounded-full object-cover ring-2 ring-white/80 sm:h-36 sm:w-36"
          />
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Ernst Naezer</h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-200 sm:text-xl">
            I started out writing software. These days I lead teams that run and modernise the IT services people
            rely on every day. I still enjoy making complex things simple.
          </p>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
            <a href={`mailto:${links.email}`} className="hover:text-white text-neutral-300">
              {links.email}
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white text-neutral-300">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white text-neutral-300">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <Section id="how-i-work" title="How I work">
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-300">
          <p>
            I want the organisations I lead to be places where people can do their best work. For me, that starts
            with being clear about where we’re going, explaining the choices we make and trusting people to make
            decisions.
          </p>
          <p>
            Sometimes that means investing in new technology. Sometimes it means changing who makes a decision,
            or simply getting the right people in the same room.
          </p>
        </div>
      </Section>

      <Section id="work" title="Selected work">
        <div className="grid gap-12 md:grid-cols-2">
          {work.map((w) => (
            <article key={w.org}>
              <p className="font-mono text-xs text-neutral-400">
                {w.period} · {w.org}
              </p>
              <h3 className={`mt-2 font-semibold ${w.featured ? 'text-3xl' : 'text-2xl'}`}>{w.title}</h3>
              <p className="mt-1 text-sm text-neutral-400">{w.role}</p>
              {w.body.map((para) => (
                <p key={para} className="mt-4 leading-relaxed text-neutral-300">
                  {para}
                </p>
              ))}
              {w.links?.map((l) => (
                <p key={l.href} className="mt-3 text-sm">
                  <ExternalLink href={l.href}>{l.label} ↗</ExternalLink>
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>

      <Section id="talks" title="Selected talks">
        <ul className="divide-y divide-neutral-800 border-y border-neutral-800">
          {talks.map((t) => (
            <li key={t.title} className="grid gap-1 py-4 sm:grid-cols-[4rem_14rem_1fr] sm:gap-6">
              <span className="font-mono text-sm text-neutral-500">{t.year}</span>
              <span className="text-sm text-neutral-400">{t.event}</span>
              <span>
                {t.href ? <ExternalLink href={t.href}>{t.title}</ExternalLink> : t.title}
                {t.kind && <span className="ml-2 font-mono text-xs text-neutral-500">{t.kind}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="volunteering" title="Off the clock: volunteering">
        <h3 className="text-2xl font-semibold">SVZ Zoetermeer</h3>
        <p className="mt-4 max-w-3xl leading-relaxed text-neutral-300">
          Since 2024 I’ve chaired SVZ Zoetermeer, a sports club with around 150 members. We’re working with the
          municipality to find a new home for the club and agree on how we’ll keep members safe and supervise
          activities there.
        </p>
      </Section>

      <Section id="demoscene" title="Off the clock: demoscene">
        <div className="grid gap-8 sm:grid-cols-3">
          {demos.map((d) => (
            <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-video overflow-hidden bg-neutral-900">
                <Image
                  src={d.thumb}
                  alt={`${d.title}, ${d.party}`}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 font-mono text-xs">▶ watch</span>
              </div>
              <h3 className="mt-3 font-semibold">
                {d.title} <span className="font-normal text-neutral-400">· {d.party}</span>
              </h3>
              <p className="mt-1 text-sm text-neutral-400">{d.note}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section id="tabletop" title="Off the clock: tabletop">
        <div className="grid gap-8 sm:grid-cols-[1fr_12rem]">
          <div>
            <h3 className="text-2xl font-semibold">{campaign.title}</h3>
            <p className="mt-1 text-neutral-400">{campaign.subtitle}</p>
            {campaign.body.map((para) => (
              <p key={para} className="mt-4 leading-relaxed text-neutral-300">
                {para}
              </p>
            ))}
          </div>
          <figure className="mx-auto w-full max-w-[12rem]">
            <Image
              src={campaign.feature.src}
              alt={campaign.feature.title}
              width={campaign.feature.width}
              height={campaign.feature.height}
              sizes="(min-width: 640px) 12rem, 100vw"
              className="w-full"
            />
            <figcaption className="mt-2 font-mono text-xs text-neutral-500">{campaign.feature.title}</figcaption>
          </figure>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-6">
          {campaign.figures.map((f) => (
            <figure key={f.src}>
              <Image
                src={f.src}
                alt={`${f.name}, ${f.role}`}
                width={480}
                height={856}
                sizes="(min-width: 640px) 16vw, 33vw"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="mt-2 text-sm leading-tight">
                {f.name}
                <span className="block font-mono text-xs text-neutral-500">{f.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="photography" title="Off the clock: photography">
        <div className="grid gap-6 sm:grid-cols-2">
          {photos.map((p) => (
            <figure key={p.src}>
              <Image
                src={p.src}
                alt={p.title}
                width={p.width}
                height={p.height}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="mt-2 font-mono text-xs text-neutral-500">{p.title}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-4 border-t border-neutral-800 px-6 py-10 font-mono text-xs text-neutral-500">
        <span>© {new Date().getFullYear()} Ernst Naezer</span>
        <a href={`mailto:${links.email}`} className="hover:text-white">
          {links.email}
        </a>
      </footer>
    </main>
  )
}
