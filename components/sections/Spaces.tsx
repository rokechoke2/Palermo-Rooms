"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { spaces } = siteConfig;

export function Spaces() {
  const { t } = useLanguage();

  return (
    <Section id="spaces" stacked className="bg-primary">
      <SectionHeading
        title={spaces.title}
        subtitle={spaces.subtitle}
        tone="onColor"
        align="center"
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {spaces.items.map((item, index) => (
          <Reveal key={item.name.es} delay={index * 0.08}>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src={item.image}
                alt={t(item.name)}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/25 to-transparent" />
              <div className="absolute bottom-0 p-5">
                <h3 className="font-heading text-lg font-semibold text-white">
                  {t(item.name)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">
                  {t(item.description)}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
