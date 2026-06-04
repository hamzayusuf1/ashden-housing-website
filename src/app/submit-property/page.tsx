import type { Metadata } from "next";
import { Handshake, MapPin, Clock, CheckCircle2, ChevronDown } from "lucide-react";
import PropertyForm from "@/components/PropertyForm";

export const metadata: Metadata = {
  title: "Guaranteed Rent for Landlords",
  description:
    "Get guaranteed rent on your property with Ashden Housing. No void periods, no tenant issues, no compliance headaches. We handle everything.",
};

const PHONE_TEL = "+447507112497";
const PHONE_DISPLAY = "+44 (0)7507 112 497";

const pitchPoints = [
  "No void periods",
  "No tenant issues",
  "No chasing rent",
  "No compliance headaches",
];

const steps = [
  { step: "01", title: "Submit your details", body: "Six fields, sixty seconds." },
  { step: "02", title: "We assess your property", body: "We review the details and run our checks." },
  { step: "03", title: "Quote within 24 hours", body: "A guaranteed rent figure, in writing." },
  { step: "04", title: "Rent starts", body: "Contract signed, rent paid every month from day one." },
];

const faqs = [
  {
    q: "What types of property do you take?",
    a: "We work with houses, flats, and HMOs across the UK. Properties should be in lettable condition or close to it. We will give you an honest assessment at the quote stage.",
  },
  {
    q: "Do I get paid even if the property is empty?",
    a: "Yes. Our agreements pay you every month regardless of occupancy. That is the whole point.",
  },
  {
    q: "Who handles maintenance and repairs?",
    a: "We do. Day to day maintenance is our responsibility. We keep the property in good order and deal with tenants directly.",
  },
  {
    q: "What happens at the end of the agreement?",
    a: "We return the property to you in the same condition we received it, subject to fair wear and tear. Most landlords choose to renew.",
  },
  {
    q: "Is my property covered by the Renters' Rights Act?",
    a: "We manage all compliance requirements, including Renters' Rights Act obligations. You do not need to worry about the regulatory side.",
  },
];

export default function SubmitPropertyPage() {
  return (
    <section className="bg-warm-white min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(35,124,139,0.15)_1px,transparent_0)] [background-size:32px_32px] opacity-50" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />

      <div className="relative max-w-2xl mx-auto px-5 py-10 md:py-16">
        {/* Headline */}
        <div className="text-center mb-8 md:mb-10">
          <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
            For Landlords
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-charcoal mt-4 mb-6 leading-[0.98] tracking-tight">
            Guaranteed rent.
            <br />
            <span className="text-teal">No voids. No hassle.</span>
          </h1>
          <p className="text-base md:text-lg text-grey-text leading-relaxed max-w-xl mx-auto">
            We lease your property on a long term agreement and pay you every month, occupied or not. We take on the tenants, the compliance, and the regulation. You get paid.
          </p>
        </div>

        {/* Pitch points */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
          {pitchPoints.map((point) => (
            <div
              key={point}
              className="flex items-center gap-2 bg-white border border-grey-mid rounded-full px-3 py-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-teal shrink-0" />
              <span className="text-[0.7rem] sm:text-xs font-medium text-charcoal">{point}</span>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-white border border-grey-mid rounded-2xl p-6 md:p-9 shadow-[0_30px_80px_-30px_rgba(30,30,30,0.2)]">
          <h2 className="font-display text-xl font-bold text-charcoal mb-1">Get a quote</h2>
          <p className="text-sm text-grey-text mb-6">Six fields. Sixty seconds. We will call you back.</p>
          <PropertyForm />
        </div>

        {/* Trust signals */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: MapPin, text: "Properties managed across the UK" },
            { icon: Handshake, text: "Long term landlord agreements" },
            { icon: Clock, text: "Team available seven days a week" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-start gap-2.5 bg-white/60 border border-grey-mid rounded-xl p-4"
            >
              <item.icon className="w-4 h-4 text-navy shrink-0 mt-0.5" />
              <span className="text-xs text-grey-text leading-snug">{item.text}</span>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-charcoal mb-6">How it works</h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="flex items-start gap-4 bg-white border border-grey-mid rounded-xl p-5">
                <span className="font-display text-2xl font-extrabold text-teal/30 leading-none shrink-0">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-charcoal text-sm mb-0.5">{s.title}</h3>
                  <p className="text-xs text-grey-text">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-charcoal mb-6">Common questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group bg-white border border-grey-mid rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                  <span className="font-display font-semibold text-sm text-charcoal">{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-grey-text shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="px-5 pb-4 text-sm text-grey-text leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Call CTA */}
        <p className="text-center text-sm text-grey-text mt-10">
          Prefer to talk?{" "}
          <a
            href={`tel:${PHONE_TEL}`}
            className="font-semibold text-navy hover:text-teal transition-colors"
          >
            Call {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  );
}
