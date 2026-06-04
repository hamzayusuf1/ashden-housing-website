import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ashden Housing — phone, email, and enquiry form for landlords, local authorities, and investors.",
};

const PHONE_DISPLAY = "+44 (0)7507 112 497";
const PHONE_TEL = "+447507112497";

const quickLinks = [
  { href: "/submit-property", label: "Have a property?", sub: "Guaranteed rent enquiry" },
  { href: "/temporary-accommodation", label: "Local authority enquiry", sub: "Temporary accommodation" },
  { href: "/investors", label: "Investor enquiry", sub: "Partnership opportunities" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-warm-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(35,124,139,0.15)_1px,transparent_0)] [background-size:32px_32px] opacity-60" />
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 pt-20 md:pt-28 pb-16 md:pb-20">
          <div className="max-w-2xl">
            <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
              Get in touch
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-charcoal mt-4 mb-6 leading-[0.98] tracking-tight">
              We respond within
              <br />
              <span className="text-teal">one working day.</span>
            </h1>
            <p className="text-lg text-grey-text leading-relaxed">
              Use the form below or reach us directly. All enquiries welcome.
            </p>
          </div>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-4">
              <div className="space-y-6">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-xl bg-teal-light group-hover:bg-teal flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-4.5 h-4.5 text-navy group-hover:text-white transition-colors" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-grey-text mb-0.5">Phone</p>
                    <p className="font-medium text-charcoal group-hover:text-teal transition-colors">{PHONE_DISPLAY}</p>
                  </div>
                </a>

                <a
                  href="mailto:info@ashdenhousing.co.uk"
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-xl bg-teal-light group-hover:bg-teal flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-4.5 h-4.5 text-navy group-hover:text-white transition-colors" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-grey-text mb-0.5">Email</p>
                    <p className="font-medium text-charcoal group-hover:text-teal transition-colors">info@ashdenhousing.co.uk</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-xl bg-teal-light flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-navy" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-grey-text mb-0.5">Address</p>
                    <p className="font-medium text-charcoal">Birmingham, West Midlands</p>
                  </div>
                </div>
              </div>

              {/* Quick links */}
              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-grey-text mb-4">
                  Specific enquiry?
                </p>
                <div className="space-y-2">
                  {quickLinks.map((ql) => (
                    <Link
                      key={ql.href}
                      href={ql.href}
                      className="flex items-center justify-between p-4 bg-warm-white border border-grey-mid rounded-xl hover:border-teal group transition-all"
                    >
                      <div>
                        <p className="text-sm font-semibold text-charcoal group-hover:text-teal transition-colors">{ql.label}</p>
                        <p className="text-xs text-grey-text">{ql.sub}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-grey-mid group-hover:text-teal group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <div className="bg-warm-white rounded-2xl p-7 md:p-10 border border-grey-mid">
                <h2 className="font-display text-2xl font-bold text-charcoal mb-1">Send a message</h2>
                <p className="text-sm text-grey-text mb-6">We&apos;ll get back to you within one working day.</p>
                <ContactForm subject="General Contact Enquiry" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
