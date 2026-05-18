"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const { t } = useLanguage();
  const f = t.contact.form;

  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Volta pra idle depois de 6s
      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nome + Email (grid 2 col no desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field
          label={f.name_label}
          name="name"
          type="text"
          required
          placeholder={f.name_placeholder}
          value={formData.name}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <Field
          label={f.email_label}
          name="email"
          type="email"
          required
          placeholder={f.email_placeholder}
          value={formData.email}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </div>

      <Field
        label={f.subject_label}
        name="subject"
        type="text"
        placeholder={f.subject_placeholder}
        value={formData.subject}
        onChange={handleChange}
        disabled={isSubmitting}
      />

      <Field
        label={f.message_label}
        name="message"
        as="textarea"
        required
        placeholder={f.message_placeholder}
        value={formData.message}
        onChange={handleChange}
        disabled={isSubmitting}
      />

      {/* Submit */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-start gap-2 text-primary text-sm"
            >
              <Check size={16} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold">
                  {f.success_title}
                </p>
                <p className="text-muted text-xs mt-1">{f.success_message}</p>
              </div>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-start gap-2 text-red-400 text-sm"
            >
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold">
                  {f.error_title}
                </p>
                <p className="text-muted text-xs mt-1">{f.error_message}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={isSubmitting}
          className="ml-auto inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={12} className="animate-spin" />
              {f.submitting}
            </>
          ) : (
            <>
              {f.submit}
              <Send size={12} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/* ---------- Field component ---------- */

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  as?: "input" | "textarea";
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  disabled?: boolean;
}

function Field({
  label,
  name,
  type = "text",
  as = "input",
  required,
  placeholder,
  value,
  onChange,
  disabled,
}: FieldProps) {
  const baseClass =
    "w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground font-sans text-sm placeholder:text-muted-dark focus:outline-none focus:border-primary/60 focus:bg-card transition-colors disabled:opacity-60";

  return (
    <label className="block">
      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-2">
        {label}
        {required && <span className="text-primary">*</span>}
      </span>

      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          rows={6}
          className={`${baseClass} resize-y min-h-[140px]`}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={baseClass}
        />
      )}
    </label>
  );
}
