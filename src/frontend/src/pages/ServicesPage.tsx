import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Crown,
  Droplets,
  Gift,
  MapPin,
  Minus,
  Sparkles,
  Star,
} from "lucide-react";

const SERVICE_PACKAGES = [
  {
    id: "basic",
    name: "Foam Fun Basic",
    price: 499,
    duration: "30 minutes",
    features: [
      "Exterior foam wash",
      "Rinse & dry",
      "Tyre shine",
      "Window clean",
    ],
    perfectFor: "Regular maintenance washes",
    popular: false,
    icon: Droplets,
  },
  {
    id: "premium",
    name: "Foam Fun Premium",
    price: 799,
    duration: "45 minutes",
    features: [
      "Everything in Basic",
      "Interior vacuum",
      "Dashboard wipe",
      "Air freshener",
      "Foam gun treatment",
    ],
    perfectFor: "Weekly deep cleans",
    popular: true,
    icon: Sparkles,
  },
  {
    id: "pro",
    name: "Foam Fun Pro",
    price: 1199,
    duration: "60 minutes",
    features: [
      "Everything in Premium",
      "Engine bay clean",
      "Ceramic coating",
      "Scratch inspection",
      "Premium detailing",
      "Before/after photos",
    ],
    perfectFor: "Premium detailing experience",
    popular: false,
    icon: Crown,
  },
];

const MEMBERSHIP = {
  id: "membership",
  name: "Founding Member",
  price: 2999,
  period: "month",
  features: [
    "4 washes/month",
    "Priority booking",
    "Loyalty rewards",
    "Member discounts",
  ],
  badge: "Limited Spots - First 100 Members",
};

const COMPARISON_FEATURES = [
  {
    label: "Price",
    basic: "₹499",
    premium: "₹799",
    pro: "₹1199",
    monthly: "₹2999/mo",
  },
  {
    label: "Duration",
    basic: "30 min",
    premium: "45 min",
    pro: "60 min",
    monthly: "4 washes",
  },
  {
    label: "Exterior Wash",
    basic: true,
    premium: true,
    pro: true,
    monthly: true,
  },
  {
    label: "Interior Clean",
    basic: false,
    premium: true,
    pro: true,
    monthly: true,
  },
  {
    label: "Dashboard Wipe",
    basic: false,
    premium: true,
    pro: true,
    monthly: true,
  },
  { label: "Foam Gun", basic: false, premium: true, pro: true, monthly: true },
  {
    label: "Engine Bay",
    basic: false,
    premium: false,
    pro: true,
    monthly: true,
  },
  {
    label: "Ceramic Coating",
    basic: false,
    premium: false,
    pro: true,
    monthly: false,
  },
  {
    label: "Rewards Points",
    basic: false,
    premium: false,
    pro: false,
    monthly: true,
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Book Online",
    description:
      "Choose your package, pick a date & time, and share your location.",
    icon: Calendar,
  },
  {
    step: 2,
    title: "We Arrive",
    description:
      "Our trained team reaches your doorstep with professional gear.",
    icon: MapPin,
  },
  {
    step: 3,
    title: "Foam Experience",
    description:
      "Enjoy the interactive foam spray while we detail your car to perfection.",
    icon: Sparkles,
  },
];

function PackageCard({
  pkg,
}: {
  pkg: (typeof SERVICE_PACKAGES)[number];
}) {
  const Icon = pkg.icon;
  return (
    <div
      className={`glass-card rounded-2xl p-6 md:p-8 flex flex-col h-full relative transition-smooth hover:-translate-y-1 ${
        pkg.popular ? "neon-border" : ""
      }`}
      data-ocid={`services.package.${pkg.id}.card`}
    >
      {pkg.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-[#00D9FF] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
            Most Popular
          </span>
        </div>
      )}
      <div className="mb-6">
        <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-[#00D9FF]" />
        </div>
        <h3 className="font-display text-xl font-bold text-foreground mb-1">
          {pkg.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="font-display text-3xl font-bold neon-text">
            ₹{pkg.price}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
          <Clock className="h-3.5 w-3.5" />
          <span>{pkg.duration}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-6 flex-1">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-muted-foreground"
          >
            <Check className="h-4 w-4 text-[#00D9FF] mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mb-6">
        <p className="text-xs text-muted-foreground/70 uppercase tracking-wider font-medium mb-1">
          Perfect for
        </p>
        <p className="text-sm text-foreground">{pkg.perfectFor}</p>
      </div>

      <Link
        to="/booking"
        search={{ package: pkg.id }}
        className="block"
        data-ocid={`services.package.${pkg.id}.book_button`}
      >
        <Button
          variant={pkg.popular ? "default" : "outline"}
          className={`w-full font-semibold ${
            pkg.popular
              ? "bg-[#00D9FF] text-black hover:bg-[#00D9FF]/90 shadow-neon-glow"
              : "border-white/20 text-foreground hover:bg-white/5 hover:border-[#00D9FF]/50"
          }`}
        >
          Book {pkg.name.replace("Foam Fun ", "")}
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Link>
    </div>
  );
}

function ComparisonTable() {
  return (
    <div
      className="overflow-x-auto -mx-4 px-4"
      data-ocid="services.comparison.table"
    >
      <table className="w-full min-w-[600px] border-collapse">
        <thead>
          <tr>
            <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground border-b border-white/10">
              Feature
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10">
              Basic
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-[#00D9FF] border-b border-white/10">
              Premium
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10">
              Pro
            </th>
            <th className="text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10">
              Monthly
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON_FEATURES.map((row) => (
            <tr
              key={row.label}
              className="hover:bg-white/[0.02] transition-smooth"
            >
              <td className="py-3.5 px-4 text-sm text-muted-foreground border-b border-white/5">
                {row.label}
              </td>
              {(["basic", "premium", "pro", "monthly"] as const).map((col) => {
                const val = row[col];
                return (
                  <td
                    key={col}
                    className="py-3.5 px-4 text-center border-b border-white/5"
                  >
                    {typeof val === "boolean" ? (
                      val ? (
                        <Check className="h-5 w-5 text-[#00D9FF] mx-auto" />
                      ) : (
                        <Minus className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )
                    ) : (
                      <span className="text-sm text-foreground font-medium">
                        {val}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HowItWorksStep({
  step,
  isLast,
}: {
  step: (typeof HOW_IT_WORKS)[number];
  isLast: boolean;
}) {
  const Icon = step.icon;
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Connector line (desktop only) */}
      {!isLast && (
        <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-[#00D9FF]/30" />
      )}

      <div className="w-16 h-16 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/30 flex items-center justify-center mb-4 relative z-10">
        <Icon className="h-7 w-7 text-[#00D9FF]" />
      </div>
      <div className="w-8 h-8 rounded-full bg-[#00D9FF] text-black font-bold text-sm flex items-center justify-center mb-3">
        {step.step}
      </div>
      <h4 className="font-display text-lg font-semibold text-foreground mb-2">
        {step.title}
      </h4>
      <p className="text-sm text-muted-foreground max-w-[240px]">
        {step.description}
      </p>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Layout>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect foam wash experience for your vehicle
          </p>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Foam Fun Packages
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From quick refreshes to full premium detailing — we have a package
              for every need.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SERVICE_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Membership */}
      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Gradient border effect */}
            <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-[#00D9FF]/50 via-[#00D9FF]/20 to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-full px-4 py-1.5 mb-4">
                  <Star className="h-4 w-4 text-[#00D9FF]" />
                  <span className="text-xs font-semibold text-[#00D9FF] uppercase tracking-wider">
                    {MEMBERSHIP.badge}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                  Monthly Memberships
                </h2>
                <p className="text-muted-foreground mb-6 max-w-lg">
                  Join as a Founding Member and enjoy exclusive benefits,
                  priority slots, and unbeatable value.
                </p>
                <div className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start">
                  {MEMBERSHIP.features.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground bg-white/5 border border-white/10 rounded-full px-3 py-1"
                    >
                      <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                      {f}
                    </span>
                  ))}
                </div>
                <div className="flex items-baseline gap-2 justify-center lg:justify-start mb-6">
                  <span className="font-display text-4xl font-bold neon-text">
                    ₹{MEMBERSHIP.price}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <Link
                  to="/booking"
                  search={{ package: MEMBERSHIP.id }}
                  data-ocid="services.membership.join_button"
                >
                  <Button
                    size="lg"
                    className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow"
                  >
                    Join Now
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="flex-shrink-0">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-transparent border border-[#00D9FF]/20 flex items-center justify-center">
                  <Gift className="h-20 w-20 text-[#00D9FF]/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Package Comparison
            </h2>
            <p className="text-muted-foreground">
              Compare features across all our plans at a glance.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-4 md:p-8">
            <ComparisonTable />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three simple steps to a sparkling clean car at your doorstep.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <HowItWorksStep
                key={step.step}
                step={step}
                isLast={i === HOW_IT_WORKS.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#00D9FF]/20 via-[#00D9FF]/10 to-transparent border border-[#00D9FF]/20 p-10 md:p-16 text-center">
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                Ready for the Foam Experience?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Book your first wash today and discover why Foam Society is
                India&apos;s favorite car wash.
              </p>
              <Link to="/booking" data-ocid="services.cta.book_button">
                <Button
                  size="lg"
                  className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow text-lg px-8"
                >
                  Book Your First Wash
                  <ChevronRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D9FF]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00D9FF]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
