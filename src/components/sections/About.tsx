"use client";

import { Download } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import CodeBlock from "@/src/components/layout/CodeBlock";
import FadeIn from "@/src/components/animations/FadeIn";
import Magnetic from "@/src/components/animations/Magnetic";

export default function About() {
  const { t } = useLanguage();

  return (
    <CodeBlock comment="about_me" startLine={120} id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Header — sticky no desktop */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <FadeIn>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-6">
                {t.about.eyebrow}
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground leading-[1.05] text-balance mb-8">
                {t.about.title}
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Magnetic strength={0.2}>
                <a
                  href={t.about.cv_file}
                  download
                  className="inline-flex items-center justify-between gap-3 px-6 py-3 bg-[#D4F542] text-black font-mono text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#c4e532] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {t.about.download_cv}
                </a>
              </Magnetic>
            </FadeIn>
          </div>
        </div>

        {/* Texto */}
        <div className="lg:col-span-7 space-y-6">
          <FadeIn delay={0.15}>
            <p className="text-muted text-base md:text-lg leading-relaxed text-pretty">
              {t.about.paragraph_1}
            </p>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="text-muted text-base md:text-lg leading-relaxed text-pretty">
              {t.about.paragraph_2}
            </p>
          </FadeIn>

          {/* Beyond code */}
          <FadeIn delay={0.35}>
            <div className="pt-6 mt-6 border-t border-border">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-3">
                // {t.about.beyond_label.toLowerCase().replace(" ", "_")}
              </p>
              <p className="text-muted text-base md:text-lg leading-relaxed text-pretty">
                {t.about.paragraph_3}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </CodeBlock>
  );
}
