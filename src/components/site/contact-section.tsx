"use client";

import * as React from "react";
import { ArrowUpRight, Loader2, Check } from "lucide-react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const TYPES = ["SaaS / App", "Landing Page", "Interactive Story", "Design System", "Just saying hi"];

const SOCIALS = [
  { label: "Email", value: "hello@rushway.space", href: "mailto:hello@rushway.space" },
  { label: "Instagram", value: "@rushway.space", href: "#" },
  { label: "Dribbble", value: "/rushway", href: "#" },
  { label: "Read.cv", value: "/rushway", href: "#" },
];

export function ContactSection() {
  const { toast } = useToast();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState(TYPES[0]);
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }
      setDone(true);
      toast({
        title: "Note sent",
        description: data.message,
      });
      setName("");
      setEmail("");
      setType(TYPES[0]);
      setMessage("");
    } catch (err) {
      toast({
        title: "Couldn’t send",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="contact" className="border-t border-border">
      <SectionLabel index="07">Contact</SectionLabel>

      <Reveal as="div" className="mt-8 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
          Need an interface, have a question, or just want to say hi — reach out
          at.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: direct + socials */}
        <div className="lg:col-span-5">
          <Reveal as="div">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              write directly
            </p>
            <a
              href="mailto:hello@rushway.space"
              className="group mt-3 inline-flex items-baseline gap-2 font-display text-2xl font-semibold tracking-tight transition-colors hover:text-brand sm:text-3xl"
            >
              hello@rushway.space
              <ArrowUpRight className="size-5 translate-y-0.5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
            </a>
          </Reveal>

          <Reveal delay={0.1} as="div" className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              or find us here
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {SOCIALS.slice(1).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="group flex items-center justify-between rounded-lg border border-border px-3 py-2.5 transition-colors hover:border-brand/40 hover:bg-card"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {s.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium">
                    {s.value}
                    <ArrowUpRight className="size-3 text-muted-foreground transition-colors group-hover:text-brand" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16} as="div" className="mt-10 border-l-2 border-brand pl-5">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              We read every note and reply within two working days — no auto
              replies, no sales funnels. If it’s not a fit, we’ll say so honestly.
            </p>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} as="div" className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            className="rounded-xl border border-border bg-card/40 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                send a note
              </span>
              <span className="font-mono text-[11px] text-brand">
                {done ? "[ sent ]" : "[ draft ]"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor="name">
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
            </div>

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                what’s it about
              </p>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={cn(
                      "rounded-full border px-3.5 py-2 font-mono text-xs transition-colors",
                      type === t
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Field label="Tell us a bit" htmlFor="message">
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Product, stage, what you’re stuck on, timeline — or just a hello."
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-brand hover:text-brand-foreground disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : done ? (
                <>
                  <Check className="size-4" />
                  Sent — send another?
                </>
              ) : (
                <>
                  Send a note
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
            <p className="mt-3 font-mono text-[10px] text-muted-foreground">
              {"> "}no spam, no slides, no fluff. just a reply.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
