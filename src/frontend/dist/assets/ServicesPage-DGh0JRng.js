import { j as jsxRuntimeExports, L as Link } from "./index-C0FjH70Y.js";
import { c as createLucideIcon, L as Layout, D as Droplets, B as Button } from "./Layout-gcED1y3C.js";
import { S as Sparkles, C as ChevronRight } from "./sparkles-D3_CJIXU.js";
import { C as Crown } from "./crown-DLxseZu1.js";
import { S as Star } from "./star-DkTduTuN.js";
import { C as Check } from "./check-DmUllqfZ.js";
import { G as Gift } from "./gift-M9pJqkKZ.js";
import { C as Calendar, a as Clock } from "./clock-CzROeaUF.js";
import { M as MapPin } from "./map-pin-CunnodAD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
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
      "Window clean"
    ],
    perfectFor: "Regular maintenance washes",
    popular: false,
    icon: Droplets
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
      "Foam gun treatment"
    ],
    perfectFor: "Weekly deep cleans",
    popular: true,
    icon: Sparkles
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
      "Before/after photos"
    ],
    perfectFor: "Premium detailing experience",
    popular: false,
    icon: Crown
  }
];
const MEMBERSHIP = {
  id: "membership",
  price: 2999,
  features: [
    "4 washes/month",
    "Priority booking",
    "Loyalty rewards",
    "Member discounts"
  ],
  badge: "Limited Spots - First 100 Members"
};
const COMPARISON_FEATURES = [
  {
    label: "Price",
    basic: "₹499",
    premium: "₹799",
    pro: "₹1199",
    monthly: "₹2999/mo"
  },
  {
    label: "Duration",
    basic: "30 min",
    premium: "45 min",
    pro: "60 min",
    monthly: "4 washes"
  },
  {
    label: "Exterior Wash",
    basic: true,
    premium: true,
    pro: true,
    monthly: true
  },
  {
    label: "Interior Clean",
    basic: false,
    premium: true,
    pro: true,
    monthly: true
  },
  {
    label: "Dashboard Wipe",
    basic: false,
    premium: true,
    pro: true,
    monthly: true
  },
  { label: "Foam Gun", basic: false, premium: true, pro: true, monthly: true },
  {
    label: "Engine Bay",
    basic: false,
    premium: false,
    pro: true,
    monthly: true
  },
  {
    label: "Ceramic Coating",
    basic: false,
    premium: false,
    pro: true,
    monthly: false
  },
  {
    label: "Rewards Points",
    basic: false,
    premium: false,
    pro: false,
    monthly: true
  }
];
const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Book Online",
    description: "Choose your package, pick a date & time, and share your location.",
    icon: Calendar
  },
  {
    step: 2,
    title: "We Arrive",
    description: "Our trained team reaches your doorstep with professional gear.",
    icon: MapPin
  },
  {
    step: 3,
    title: "Foam Experience",
    description: "Enjoy the interactive foam spray while we detail your car to perfection.",
    icon: Sparkles
  }
];
function PackageCard({
  pkg
}) {
  const Icon = pkg.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `glass-card rounded-2xl p-6 md:p-8 flex flex-col h-full relative transition-smooth hover:-translate-y-1 ${pkg.popular ? "neon-border" : ""}`,
      "data-ocid": `services.package.${pkg.id}.card`,
      children: [
        pkg.popular && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 left-1/2 -translate-x-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#00D9FF] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider", children: "Most Popular" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-[#00D9FF]/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 text-[#00D9FF]" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-1", children: pkg.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-baseline gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-3xl font-bold neon-text", children: [
            "₹",
            pkg.price
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground text-sm mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: pkg.duration })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-6 flex-1", children: pkg.features.map((feature) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-2.5 text-sm text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-[#00D9FF] mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: feature })
            ]
          },
          feature
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 uppercase tracking-wider font-medium mb-1", children: "Perfect for" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: pkg.perfectFor })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/booking",
            search: { package: pkg.id },
            className: "block",
            "data-ocid": `services.package.${pkg.id}.book_button`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: pkg.popular ? "default" : "outline",
                className: `w-full font-semibold ${pkg.popular ? "bg-[#00D9FF] text-black hover:bg-[#00D9FF]/90 shadow-neon-glow" : "border-white/20 text-foreground hover:bg-white/5 hover:border-[#00D9FF]/50"}`,
                children: [
                  "Book ",
                  pkg.name.replace("Foam Fun ", ""),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
function ComparisonTable() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "overflow-x-auto -mx-4 px-4",
      "data-ocid": "services.comparison.table",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[600px] border-collapse", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-4 px-4 text-sm font-medium text-muted-foreground border-b border-white/10", children: "Feature" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10", children: "Basic" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-4 px-4 text-sm font-semibold text-[#00D9FF] border-b border-white/10", children: "Premium" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10", children: "Pro" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-4 px-4 text-sm font-semibold text-foreground border-b border-white/10", children: "Monthly" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: COMPARISON_FEATURES.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-white/[0.02] transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3.5 px-4 text-sm text-muted-foreground border-b border-white/5", children: row.label }),
              ["basic", "premium", "pro", "monthly"].map((col) => {
                const val = row[col];
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3.5 px-4 text-center border-b border-white/5",
                    children: typeof val === "boolean" ? val ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5 text-[#00D9FF] mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-5 w-5 text-muted-foreground/40 mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: val })
                  },
                  col
                );
              })
            ]
          },
          row.label
        )) })
      ] })
    }
  );
}
function HowItWorksStep({
  step,
  isLast
}) {
  const Icon = step.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center text-center", children: [
    !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-[#00D9FF]/30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/30 flex items-center justify-center mb-4 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-7 w-7 text-[#00D9FF]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-[#00D9FF] text-black font-bold text-sm flex items-center justify-center mb-3", children: step.step }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg font-semibold text-foreground mb-2", children: step.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-[240px]", children: step.description })
  ] });
}
function ServicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative overflow-hidden bg-background py-16 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-6xl font-bold text-foreground mb-4", children: "Our Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto", children: "Choose the perfect foam wash experience for your vehicle" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 md:py-20 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "Foam Fun Packages" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "From quick refreshes to full premium detailing — we have a package for every need." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8", children: SERVICE_PACKAGES.map((pkg) => /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCard, { pkg }, pkg.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 md:py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-[#00D9FF]/50 via-[#00D9FF]/20 to-transparent pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center lg:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-full px-4 py-1.5 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 text-[#00D9FF]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#00D9FF] uppercase tracking-wider", children: MEMBERSHIP.badge })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "Monthly Memberships" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-lg", children: "Join as a Founding Member and enjoy exclusive benefits, priority slots, and unbeatable value." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 mb-8 justify-center lg:justify-start", children: MEMBERSHIP.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground bg-white/5 border border-white/10 rounded-full px-3 py-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-[#00D9FF]" }),
                f
              ]
            },
            f
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 justify-center lg:justify-start mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-4xl font-bold neon-text", children: [
              "₹",
              MEMBERSHIP.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "/month" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/booking",
              search: { package: MEMBERSHIP.id },
              "data-ocid": "services.membership.join_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow",
                  children: [
                    "Join Now",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-transparent border border-[#00D9FF]/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-20 w-20 text-[#00D9FF]/60" }) }) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 md:py-20 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "Package Comparison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Compare features across all our plans at a glance." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl p-4 md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ComparisonTable, {}) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 md:py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "How It Works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Three simple steps to a sparkling clean car at your doorstep." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6", children: HOW_IT_WORKS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        HowItWorksStep,
        {
          step,
          isLast: i === HOW_IT_WORKS.length - 1
        },
        step.step
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 md:py-20 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#00D9FF]/20 via-[#00D9FF]/10 to-transparent border border-[#00D9FF]/20 p-10 md:p-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl font-bold text-foreground mb-4", children: "Ready for the Foam Experience?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8 max-w-xl mx-auto", children: "Book your first wash today and discover why Foam Society is India's favorite car wash." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "services.cta.book_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "lg",
            className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow text-lg px-8",
            children: [
              "Book Your First Wash",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-5 w-5 ml-1" })
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-64 h-64 bg-[#00D9FF]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-48 h-48 bg-[#00D9FF]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" })
    ] }) }) })
  ] });
}
export {
  ServicesPage as default
};
