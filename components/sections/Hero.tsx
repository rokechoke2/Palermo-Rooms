"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";

const { hero } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] flex-col items-start justify-end overflow-hidden bg-primary pb-16 pt-28 md:pb-28 md:pt-40"
    >
      {hero.backgroundImage && (
        <Image
          src={hero.backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      )}

      <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/65 to-primary/15" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <Reveal>
          {hero.eyebrow && (
            <span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="max-w-2xl font-heading text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8">
            <WhatsAppButton label={t(hero.ctaText)} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
