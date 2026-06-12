import { useState } from "react";
import { NextSeo } from "next-seo";
import { motion } from "framer-motion";

import ContactForm, {
  type ContactFormValues,
} from "@/components/contact-form/contact-form";
import ContactMailToast, {
  type MailSentToastState,
} from "@/components/contact-form/contact-mail-toast";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Contact() {
  const [isSendingMail, setIsSendingMail] = useState(false);
  const [toastState, setToastState] = useState<MailSentToastState>({
    type: null,
    value: false,
    message: "",
  });

  const handleSubmit = async (values: ContactFormValues) => {
    setIsSendingMail(true);
    try {
      const response = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        setToastState({
          type: "success",
          value: true,
          message: "Successfully sent! I'll get back to you soon.",
        });
      } else {
        setToastState({
          type: response.status === 429 ? "warning" : "failure",
          value: true,
          message:
            response.status === 429
              ? "Rate Limiter: Only 5 emails per hour"
              : "Oops! Unable to send email. Try rayannkhn0@gmail.com directly.",
        });
      }
    } catch {
      setToastState({
        type: "failure",
        value: true,
        message:
          "Oops! Unable to send email. Try rayannkhn0@gmail.com directly.",
      });
    }
    setIsSendingMail(false);
  };

  return (
    <>
      <NextSeo
        title="Contact | Muhammad Rayan"
        description="Get in touch with Muhammad Rayan for software development, freelance projects, or just to say hi."
        canonical={`${siteMetadata.siteUrl}/contact`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/contact`,
          title: "Contact | Muhammad Rayan",
          description:
            "Get in touch with Muhammad Rayan for software development, freelance projects, or just to say hi.",
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />
      <section className="mx-auto mb-16 mt-6 w-full max-w-7xl px-6 sm:mt-8 sm:px-14 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-8 md:flex-row md:justify-between"
        >
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground md:text-5xl">
              Let&apos;s talk
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m currently looking for new opportunities. Whether you have
              a question or just want to say hi, I&apos;ll try my best to get
              back to you!
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Email
                </h3>
                <a
                  href={`mailto:${siteMetadata.email}`}
                  className="text-base font-medium text-foreground hover:text-accent"
                >
                  {siteMetadata.email}
                </a>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Location
                </h3>
                <p className="text-base font-medium text-foreground">
                  Peshawar, Pakistan
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  GitHub
                </h3>
                <a
                  href="https://github.com/rayannkhn"
                  target="_blank"
                  rel="noreferrer"
                  className="text-base font-medium text-foreground hover:text-accent"
                >
                  github.com/rayannkhn
                </a>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  LinkedIn
                </h3>
                <a
                  href="https://linkedin.com/in/muhammad-rayan"
                  target="_blank"
                  rel="noreferrer"
                  className="text-base font-medium text-foreground hover:text-accent"
                >
                  linkedin.com/in/muhammad-rayan
                </a>
              </div>
            </div>
          </div>

          <div className="flex-1 rounded-2xl border border-accent/20 bg-background/50 p-6 shadow-lg backdrop-blur-md dark:bg-zinc-900/50 sm:p-8">
            <ContactForm
              isSubmitting={isSendingMail}
              handleSubmit={handleSubmit}
            />
          </div>
        </motion.div>
      </section>
      <ContactMailToast toastState={toastState} showToast={setToastState} />
    </>
  );
}
