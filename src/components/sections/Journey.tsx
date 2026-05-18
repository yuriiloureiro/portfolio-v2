"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/src/context/LanguageContext";
import CodeBlock from "@/src/components/layout/CodeBlock";
import FadeIn from "@/src/components/animations/FadeIn";

export default function Journey() {
  const { t } = useLanguage();
  const items = t.journey.items;

  return (
    <CodeBlock comment="my_journey" startLine={180} id="journey">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <FadeIn>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-4">
            {t.journey.eyebrow}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground leading-[1.05] text-balance mb-5">
            {t.journey.title}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-muted text-base md:text-lg leading-relaxed text-pretty">
            {t.journey.subtitle}
          </p>
        </FadeIn>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Linha vertical */}
        <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-border" />

        <ol className="space-y-10 md:space-y-12">
          {items.map((item, i) => (
            <motion.li
              key={`${item.year}-${item.title}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-10 md:pl-14"
            >
              {/* Dot */}
              <span
                className={`absolute left-0 top-1.5 w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center ${
                  item.current ? "bg-primary" : "bg-card border border-border"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${
                    item.current ? "bg-background" : "bg-primary"
                  }`}
                />
                {item.current && (
                  <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-60" />
                )}
              </span>

              {/* Conteúdo */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  {item.year}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-dark px-2 py-0.5 rounded-md border border-border">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-mono text-xl md:text-2xl font-bold tracking-tight text-foreground mb-2">
                {item.title}
              </h3>

              <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl text-pretty">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </CodeBlock>
  );
}
