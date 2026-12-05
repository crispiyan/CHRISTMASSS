"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, AlertCircle, Mail } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AuroraBackground from "@/components/aurora-background";

const CONTACT_EMAIL = "crispssocrisps@gmail.com";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    // Basic email sanity check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        form.subject || `Message from ${form.name}`,
      )}&body=${encodeURIComponent(`${form.message}

— ${form.name} (${form.email})`)}`;
      window.location.href = mailto;
      setSent(true);
      toast.success("Opening your mail app…");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <AuroraBackground />
      <Navbar />

      <main className="relative flex-1 pt-28 sm:pt-32">
        <section className="mx-auto w-full max-w-2xl px-4 pb-16 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 text-center"
          >
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Contact us
            </h1>
            <p className="mt-4 text-sm text-foreground/55">
              Questions, bug reports, feature requests — drop us a line.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/40 px-4 py-2 text-xs font-medium text-foreground/65 transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" />
              {CONTACT_EMAIL}
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong rounded-2xl p-5 sm:p-7"
          >
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-foreground/8">
                  <Send className="h-6 w-6 text-foreground/80" />
                </div>
                <h2 className="text-lg font-semibold">Message sent</h2>
                <p className="mt-2 text-sm text-foreground/55">
                  Thanks for reaching out. We&apos;ll get back to you at the
                  email you provided.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-lg border border-border/50 bg-background/40 px-4 py-2 text-xs font-medium text-foreground/80 transition-colors hover:bg-foreground/5"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-medium text-foreground/70"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      className="glow-ring h-11 w-full rounded-xl border border-border/60 bg-background/55 px-3.5 text-sm font-medium text-foreground placeholder:text-foreground/40 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-medium text-foreground/70"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      className="glow-ring h-11 w-full rounded-xl border border-border/60 bg-background/55 px-3.5 text-sm font-medium text-foreground placeholder:text-foreground/40 focus:outline-none"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-xs font-medium text-foreground/70"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="glow-ring h-11 w-full rounded-xl border border-border/60 bg-background/55 px-3.5 text-sm font-medium text-foreground placeholder:text-foreground/40 focus:outline-none"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-medium text-foreground/70"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="glow-ring w-full resize-y rounded-xl border border-border/60 bg-background/55 px-3.5 py-3 text-sm font-medium text-foreground placeholder:text-foreground/40 focus:outline-none"
                    placeholder="Tell us more..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-sweep group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-sm font-semibold text-background shadow-lg transition-all hover:scale-[1.01] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                <p className="flex items-start gap-1.5 text-xs text-foreground/45">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  We never share your email with anyone. Your message goes
                  directly to our team inbox.
                </p>
              </form>
            )}
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
