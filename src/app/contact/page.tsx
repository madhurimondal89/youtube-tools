import type { Metadata } from "next";
import { Mail, MessageSquare, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — YouTube Creator Toolkit Pro",
  description: "Get in touch with the YouTube Creator Toolkit Pro team for support, feature requests, or partnership inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact YouTube Creator Toolkit Pro",
    description: metadata.description,
    url: "https://freeyoutubetools.com/contact",
    mainEntity: {
      "@type": "Organization",
      name: "YouTube Creator Toolkit Pro",
      url: "https://freeyoutubetools.com",
      contactPoint: {
        "@type": "ContactPoint",
        email: "support@freeyoutubetools.com",
        contactType: "customer support",
      },
    },
  };

  return (
    <div className="min-h-screen py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Have questions, feedback, or a tool suggestion? We would love to hear from you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-foreground">Direct Support &amp; Feedback</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Reach out to our creator engineering team directly for support, bug reports, or feature ideas.
            </p>
            <div className="pt-2">
              <a
                href="mailto:support@freeyoutubetools.com"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                support@freeyoutubetools.com
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-foreground">Common Inquiries</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Wondering how custom Gemini and YouTube Data API keys work? Check out the Settings Modal in the top navigation bar anytime.
            </p>
            <div className="pt-2 text-xs text-muted-foreground">
              Response time: Within 24-48 business hours.
            </div>
          </div>
        </div>

        {/* Feature Suggestion Card */}
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-foreground">Have a New Tool Idea?</h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            We are actively expanding our suite of 60+ creator tools. Let us know what utilities would speed up your workflow.
          </p>
          <div className="pt-2">
            <a
              href="mailto:support@freeyoutubetools.com"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Submit Feature Request
            </a>
          </div>
        </div>

        {/* Support Guidelines & Frequently Asked Questions */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-foreground">
            Support Guidelines &amp; Common Questions
          </h2>
          <div className="grid sm:grid-cols-2 gap-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <div className="space-y-1.5">
              <h3 className="font-semibold text-foreground">Reporting a Broken Tool or Bug</h3>
              <p>
                If a specific tool returns an unexpected error or fails to parse a public YouTube URL, please email us with the tool name, the URL you tested, and a brief note on what happened. Most parser issues are resolved within 24 hours.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-foreground">API Keys &amp; Privacy</h3>
              <p>
                All 60+ tools run without requiring an account. When you connect an optional Google Gemini, OpenRouter, or YouTube Data API key, it stays strictly in your browser&apos;s local storage and is never saved on our servers.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-foreground">Requesting Custom Creator Utilities</h3>
              <p>
                Need a specialized calculator, SEO audit check, or script template for your channel workflow? Send your suggestion to support@freeyoutubetools.com and our engineering team will review it for upcoming releases.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-foreground">Partnerships &amp; Media Inquiries</h3>
              <p>
                For sponsorships, creator collaborations, or press inquiries regarding YouTube Creator Toolkit Pro, reach out via email with the subject line &quot;Partnership Inquiry&quot; for a prompt response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
