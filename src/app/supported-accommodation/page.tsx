import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Settings, Landmark, CalendarCheck, ShieldCheck, Users, Home, Building2, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Supported Exempt Accommodation",
  description:
    "Ashden Housing manages fully furnished HMOs for tenants with support needs. 10-point compliance standard, RSL partnership, Birmingham and beyond.",
};

const PHONE_DISPLAY = "+44 (0)7507 112 497";
const PHONE_TEL = "+447507112497";

const benefits = [
  {
    icon: Settings,
    title: "Fully managed",
    text: "From referral to move-out, we handle everything. No involvement required from the landlord or investor.",
  },
  {
    icon: Landmark,
    title: "Government-backed income",
    text: "Rent is funded through the enhanced Housing Benefit route via a Registered Social Landlord. Stable, not speculative.",
  },
  {
    icon: CalendarCheck,
    title: "Long-term agreements",
    text: "We operate on long-term arrangements. Consistent occupancy, consistent income, no revolving door.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance handled",
    text: "Licensing, safety certification, inspections, and regulatory obligations. All on us, end to end.",
  },
];

const referralRoutes = [
  {
    icon: Building2,
    title: "Managing agents",
    body: "Referral agents and support managing agents who work with tenants needing exempt accommodation.",
  },
  {
    icon: Users,
    title: "Support organisations",
    body: "Charities, CICs, and social enterprises who provide floating or on site support to residents.",
  },
  {
    icon: Home,
    title: "Local authority teams",
    body: "Housing options teams and social care teams making placements into supported exempt accommodation.",
  },
];

export default function SupportedAccommodationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-warm-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(35,124,139,0.15)_1px,transparent_0)] [background-size:32px_32px] opacity-60" />
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 pt-20 md:pt-28 pb-20 md:pb-28">
          <div className="max-w-4xl">
            <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
              Supported Accommodation
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-charcoal mt-4 mb-8 leading-[0.98] tracking-tight">
              Housing that holds people,
              <br />
              <span className="text-teal">not just a roof.</span>
            </h1>
            <p className="text-lg md:text-xl text-grey-text leading-relaxed max-w-2xl">
              We provide fully managed supported exempt accommodation for tenants with support needs. Furnished, bills included, maintained to standard, with support in place throughout the tenancy.
            </p>
          </div>
        </div>
      </section>

      {/* What we provide */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
                What we provide
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-6 leading-[1.05]">
                Managed HMOs. Proper standard.
              </h2>
              <div className="space-y-5 text-grey-text leading-relaxed">
                <p>
                  We operate shared houses as supported exempt accommodation for tenants with support needs. Every property is fully furnished, with all bills included. Each resident has access to regular, consistent support.
                </p>
                <p>
                  Housing benefit is claimed through the enhanced exempt route via a Registered Social Landlord. We work alongside RSL partners and support providers to make sure the arrangement is properly structured and sustainable.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[5/4] w-full rounded-3xl overflow-hidden shadow-[0_40px_100px_-30px_rgba(30,30,30,0.4)]">
                <Image
                  src="/images/interior-2.webp"
                  alt="Interior of supported accommodation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-warm-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl mb-14">
            <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
              Why it works
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 leading-[1.05]">
              Built for landlords and investors.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-white rounded-2xl p-7 border border-grey-mid hover:border-teal hover:shadow-[0_20px_50px_-20px_rgba(35,124,139,0.25)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center mb-6">
                  <b.icon className="w-5 h-5 text-navy" />
                </div>
                <h3 className="font-display font-bold text-charcoal text-lg mb-2 leading-tight">
                  {b.title}
                </h3>
                <p className="text-sm text-grey-text leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Referral pathways */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl mb-14">
            <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
              Referral pathways
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4 leading-[1.05]">
              Who we work with.
            </h2>
            <p className="text-grey-text leading-relaxed">
              We accept referrals from a range of partners. If you work with people who need supported housing, we want to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {referralRoutes.map((r) => (
              <div
                key={r.title}
                className="bg-warm-white rounded-2xl p-7 md:p-8 border border-grey-mid hover:border-teal transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-grey-mid flex items-center justify-center mb-6">
                  <r.icon className="w-5 h-5 text-navy" />
                </div>
                <h3 className="font-display font-bold text-charcoal text-xl mb-3">{r.title}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy">
                Get in touch
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-6 leading-[1.05]">
                Make a referral or enquiry.
              </h2>
              <p className="text-grey-text leading-relaxed mb-8">
                If you have a tenant who needs supported accommodation, or want to discuss a referral arrangement, get in touch.
              </p>
              <div className="space-y-4">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center gap-3 text-charcoal hover:text-teal transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full bg-teal-light group-hover:bg-teal flex items-center justify-center transition-colors">
                    <Phone className="w-4 h-4 text-navy group-hover:text-white" />
                  </span>
                  <span className="font-medium">{PHONE_DISPLAY}</span>
                </a>
                <a
                  href="mailto:info@ashdenhousing.co.uk"
                  className="flex items-center gap-3 text-charcoal hover:text-teal transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full bg-teal-light group-hover:bg-teal flex items-center justify-center transition-colors">
                    <Mail className="w-4 h-4 text-navy group-hover:text-white" />
                  </span>
                  <span className="font-medium">info@ashdenhousing.co.uk</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 md:p-10 border border-grey-mid">
                <ContactForm subject="Supported Accommodation Enquiry" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
