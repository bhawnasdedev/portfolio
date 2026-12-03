import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { clientLogos, site } from "@/data/site";
import { Container } from "@/components/ui/primitives";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mist pt-24 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(55%_60%_at_50%_0%,rgba(14,165,233,0.22),rgba(37,99,235,0.08)_55%,transparent_80%)]"
      />
      <Container className="relative flex flex-col items-center text-center">
        {/* Arch portrait — shrinks into the header pill on scroll (see Header.tsx) */}
        <div id="hero-portrait" className="relative origin-top will-change-transform">
          <div className="size-44 overflow-hidden rounded-full bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(2,132,199,0.55)] ring-1 ring-sky-200 sm:size-52">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              priority
              sizes="(min-width: 640px) 12rem, 10rem"
              className="size-full rounded-full object-cover object-[center_22%]"
            />
          </div>
          <span
            aria-label="Available for work"
            role="img"
            className="absolute bottom-4 right-4 size-4 rounded-full bg-emerald-500 ring-4 ring-white sm:bottom-5 sm:right-5"
          />
        </div>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 ring-1 ring-sky-200/70 font-mono text-[11px] uppercase tracking-[0.1em] whitespace-nowrap min-[400px]:tracking-[0.18em] text-ink/45 sm:text-xs">
          {site.name} <span className="mx-1">·</span> {site.availability}
        </p>

        <h1 className="mt-5 text-ink">
          <span className="block font-display text-[clamp(2.4rem,12.5vw,8.5rem)] font-normal leading-[0.95] tracking-[-0.045em]">
            {site.heroLines[0]}
          </span>
          <span className="text-gradient-accent block pb-2 font-serif text-[clamp(3.5rem,15vw,10rem)] italic leading-[0.9] tracking-[-0.02em]">
            {site.heroLines[1]}
          </span>
        </h1>
      </Container>

      {/* Client strip */}
      <div className="mt-14 border-t border-ink/10 py-6 sm:mt-20">
        <Container>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6 lg:grid-cols-4" aria-label="Clients">
            {clientLogos.map((c) => (
              <li key={c.name} className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-ink/10 sm:size-9">
                  {c.logo ? (
                    <Image src={c.logo} alt="" sizes="36px" className="h-auto max-h-full w-auto max-w-full object-contain" />
                  ) : (
                    <span className="text-[11px] font-bold tracking-tight text-ink">{c.monogram}</span>
                  )}
                </span>
                <span className="min-w-0 text-left leading-tight">
                  <span className="block text-[12px] font-medium text-ink min-[400px]:text-[13px] sm:text-sm">{c.name}</span>
                  <span className="mt-0.5 block text-[10px] text-ink/45 sm:text-[11px]">{c.person}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
