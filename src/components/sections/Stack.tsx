"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/src/context/LanguageContext";
import CodeBlock from "@/src/components/layout/CodeBlock";
import FadeIn from "@/src/components/animations/FadeIn";
import TechIcon from "@/src/components/stack/TechIcon";
import { techStack } from "@/src/lib/Tech-stack";

export default function Stack() {
  const { language, t } = useLanguage();

  return (
    <CodeBlock comment="tech_stack" startLine={240} id="stack">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <FadeIn>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-4">
            {t.stack.eyebrow}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground leading-[1.05] text-balance mb-5">
            {t.stack.title}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-muted text-base md:text-lg leading-relaxed text-pretty">
            {t.stack.subtitle}
          </p>
        </FadeIn>
      </div>

      {/* Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {techStack.map((group, groupIndex) => (
          <FadeIn key={group.category} delay={groupIndex * 0.08}>
            <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 h-full">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                  // {group.label[language].toLowerCase()}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.03 + groupIndex * 0.05,
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-background border border-border hover:border-primary/40 transition-colors"
                  >
                    <TechIcon icon={item.icon} color={item.color} size={14} />
                    <span className="font-mono text-xs text-foreground">
                      {item.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </CodeBlock>
  );
}
