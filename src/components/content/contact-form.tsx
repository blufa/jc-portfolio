"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { submitPortfolioContact } from "@/lib/api/public";

const schema = z.object({
  nom: z.string().min(1, "Le nom est obligatoire."),
  email: z.string().email("E-mail invalide."),
  sujet: z.string(),
  message: z.string().min(1, "Le message est obligatoire."),
});

type FormValues = z.infer<typeof schema>;

const SUJETS = ["Plateforme sur mesure", "Architecture et audit backend", "Tech Lead et mentorat", "Autre"];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { sujet: SUJETS[0] } });

  const onSubmit = async (values: FormValues) => {
    try {
      await submitPortfolioContact(values);
      setSent(true);
    } catch {
      toast.error("L'envoi du message a échoué. Merci de réessayer.");
    }
  };

  if (sent) {
    return (
      <div className="flex min-h-[320px] flex-col justify-center gap-2.5">
        <span className="text-[28px] font-extrabold tracking-tight">Message envoyé.</span>
        <span className="text-muted">Je reviens vers vous rapidement.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4.5">
      <Field label="Nom" error={errors.nom?.message}>
        <input {...register("nom")} className="min-h-12 border border-line bg-white p-3.5 text-[16px]" />
      </Field>
      <Field label="E-mail" error={errors.email?.message}>
        <input type="email" {...register("email")} className="min-h-12 border border-line bg-white p-3.5 text-[16px]" />
      </Field>
      <Field label="Sujet">
        <select {...register("sujet")} className="min-h-12 border border-line bg-white p-3.5 text-[16px]">
          {SUJETS.map((sujet) => (
            <option key={sujet}>{sujet}</option>
          ))}
        </select>
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea {...register("message")} rows={5} className="resize-y border border-line bg-white p-3.5 text-[16px]" />
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-13 bg-blue text-center font-bold text-white hover:bg-ink disabled:opacity-60"
      >
        Envoyer
      </button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-semibold">
      {label}
      {children}
      {error ? <span className="text-[13px] font-semibold text-error">{error}</span> : null}
    </label>
  );
}
