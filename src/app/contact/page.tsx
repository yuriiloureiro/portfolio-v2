"use client";

import { Mail, MapPin, CircleDot } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import CodeBlock from "@/src/components/layout/CodeBlock";
import FadeIn from "@/src/components/animations/FadeIn";
import ContactForm from "@/src/components/contact/ContactForm";

export default function ContactPage() {
  const { t } = useLanguage();
  const info = t.contact.info;

  return (
    <CodeBlock comment="contact" startLine={1} id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Header / Info — esquerda */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <FadeIn>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary mb-6">
                {t.contact.eyebrow}
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground leading-[1.05] text-balance mb-5">
                {t.contact.title}
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-muted text-base md:text-lg leading-relaxed text-pretty mb-10">
                {t.contact.subtitle}
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <ul className="space-y-5 border-t border-border pt-8">
                <InfoItem
                  icon={<Mail size={14} />}
                  label={info.email_label}
                  value={info.email_value}
                  href={`mailto:${info.email_value}`}
                />
                <InfoItem
                  icon={<MapPin size={14} />}
                  label={info.location_label}
                  value={info.location_value}
                />
                <InfoItem
                  icon={<CircleDot size={14} className="text-primary" />}
                  label={info.availability_label}
                  value={info.availability_value}
                />
              </ul>
            </FadeIn>
          </div>
        </div>

        {/* Form — direita */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.2}>
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 lg:p-10">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </div>
    </CodeBlock>
  );
}

/* ---------- InfoItem ---------- */

function InfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-1.5 flex items-center gap-2">
        {icon}
        {label}
      </span>
      <span className="font-mono text-sm text-foreground">{value}</span>
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          className="flex flex-col hover:text-primary transition-colors"
        >
          {content}
        </a>
      ) : (
        <div className="flex flex-col">{content}</div>
      )}
    </li>
  );
}
