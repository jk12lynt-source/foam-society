import { a as useAuth, j as jsxRuntimeExports, L as Link, r as reactExports, B as BookingStatus } from "./index-C0FjH70Y.js";
import { c as createLucideIcon, L as Layout, B as Button, D as Droplets } from "./Layout-gcED1y3C.js";
import { B as Badge } from "./badge--lVudK7i.js";
import { c as useMyBookings, d as useMyMembership, e as useMyReferralCode, f as useApplyReferralCode, I as Input } from "./useBackend-zpMsiuXc.js";
import { S as Skeleton } from "./skeleton-BZ-tfqEj.js";
import { a as SERVICE_PACKAGE_LABELS, B as BOOKING_STATUS_LABELS } from "./index-DPfa4YDT.js";
import { C as ChevronRight, S as Sparkles } from "./sparkles-D3_CJIXU.js";
import { C as Calendar, a as Clock } from "./clock-CzROeaUF.js";
import { C as Car } from "./car-G1JzcOc1.js";
import { M as MapPin } from "./map-pin-CunnodAD.js";
import { G as Gift } from "./gift-M9pJqkKZ.js";
import { C as Check } from "./check-DmUllqfZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
function truncatePrincipal(principal) {
  if (!principal) return "Member";
  if (principal.length <= 16) return principal;
  return `${principal.slice(0, 8)}...${principal.slice(-4)}`;
}
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatTime(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return `${hr}:${m.toString().padStart(2, "0")} ${ampm}`;
}
function statusBadgeColor(status) {
  switch (status) {
    case BookingStatus.Pending:
      return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";
    case BookingStatus.Confirmed:
      return "bg-[#00D9FF]/15 text-[#00D9FF] border-[#00D9FF]/30";
    case BookingStatus.InProgress:
      return "bg-orange-500/15 text-orange-400 border-orange-500/30";
    case BookingStatus.Completed:
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    case BookingStatus.Cancelled:
      return "bg-red-500/15 text-red-400 border-red-500/30";
    default:
      return "bg-muted text-muted-foreground";
  }
}
function StatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: `text-xs font-medium ${statusBadgeColor(status)}`,
      children: BOOKING_STATUS_LABELS[status]
    }
  );
}
function LoginGate({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[70vh] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-8 md:p-12 max-w-md w-full text-center space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-[#00D9FF]/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-8 w-8 text-[#00D9FF]" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-foreground", children: "Sign In to View Your Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Access your bookings, membership, and rewards in one place." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: onLogin,
        className: "w-full bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow h-12 text-base",
        "data-ocid": "dashboard.login_button",
        children: "Connect with Internet Identity"
      }
    )
  ] }) });
}
function WelcomeHeader({
  principal,
  hasMembership
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground", children: [
        "Welcome back,",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "neon-text", children: truncatePrincipal(principal) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Here's everything about your Foam Society account." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        variant: "outline",
        className: `self-start sm:self-auto text-xs font-medium px-3 py-1 ${hasMembership ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-muted text-muted-foreground"}`,
        children: hasMembership ? "Active Member" : "No Active Plan"
      }
    )
  ] });
}
function MembershipCard({
  membership,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 md:p-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" })
    ] });
  }
  if (!membership) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 md:p-8 text-center space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full bg-muted/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-7 w-7 text-muted-foreground" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground", children: "No Active Plan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto", children: "Unlock unlimited washes, priority booking, and exclusive rewards with a Foam Society membership." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", "data-ocid": "dashboard.browse_plans.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow", children: "Browse Plans" }) })
    ] });
  }
  const totalWashes = membership.plan === "Basic" ? 4 : membership.plan === "Premium" ? 8 : 12;
  const remaining = Number(membership.remainingWashes);
  const progress = Math.max(0, Math.min(100, remaining / totalWashes * 100));
  const renewalDate = new Date(Number(membership.renewalDate) / 1e6);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 md:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-medium", children: "Current Plan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-2xl font-bold text-foreground mt-1", children: [
          membership.plan,
          " Membership"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-[#00D9FF]/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-6 w-6 text-[#00D9FF]" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Remaining Washes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold neon-text", children: remaining })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Reward Points" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold neon-text", children: Number(membership.rewardPoints) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 col-span-2 md:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Renews On" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground", children: renewalDate.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric"
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          remaining,
          " of ",
          totalWashes,
          " washes left"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#00D9FF] font-medium", children: [
          Math.round(progress),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00D9FF]/60 transition-all duration-500",
          style: { width: `${progress}%` }
        }
      ) })
    ] })
  ] });
}
function UpcomingBookings({
  bookings,
  isLoading
}) {
  const upcoming = reactExports.useMemo(() => {
    if (!bookings) return [];
    return bookings.filter(
      (b) => b.status === BookingStatus.Pending || b.status === BookingStatus.Confirmed
    ).slice(0, 5);
  }, [bookings]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-5 w-5 text-[#00D9FF]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Upcoming Bookings" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, i)) }) : upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-8 text-center space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-6 w-6 text-muted-foreground" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "No upcoming bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your schedule is clear. Time for a foam wash?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "dashboard.book_now.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow", children: "Book Now" }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: upcoming.map((booking, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-4 md:p-5 space-y-3 hover:border-[#00D9FF]/30 transition-smooth",
        "data-ocid": `dashboard.upcoming.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-4 w-4 text-[#00D9FF] shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm truncate", children: SERVICE_PACKAGE_LABELS[booking.package] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  formatDate(booking.slot.date),
                  " ·",
                  " ",
                  formatTime(booking.slot.time)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: booking.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground truncate", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: booking.address })
          ] })
        ]
      },
      String(booking.id)
    )) })
  ] });
}
function BookingHistory({
  bookings,
  isLoading
}) {
  const past = reactExports.useMemo(() => {
    if (!bookings) return [];
    return bookings.filter(
      (b) => b.status === BookingStatus.Completed || b.status === BookingStatus.Cancelled
    );
  }, [bookings]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-[#00D9FF]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Past Bookings" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) }) : past.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No past bookings yet. Your history will appear here." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-white/5", children: past.map((booking, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between p-4 hover:bg-white/[0.02] transition-smooth",
        "data-ocid": `dashboard.history.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: SERVICE_PACKAGE_LABELS[booking.package] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(booking.slot.date) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
              "₹",
              Number(booking.totalAmount)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: booking.status })
          ] })
        ]
      },
      String(booking.id)
    )) }) })
  ] });
}
function RewardsCard({
  points,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-5 w-5 text-[#00D9FF]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "Rewards" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-5xl font-bold neon-text", children: points }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "1 point = ₹1 off your next booking" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 text-[#00D9FF]" }),
        "Earn 10 points per wash"
      ] })
    ] })
  ] });
}
function ReferralCard({
  code,
  isLoading
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const [applyInput, setApplyInput] = reactExports.useState("");
  const [applySuccess, setApplySuccess] = reactExports.useState(null);
  const applyMutation = useApplyReferralCode();
  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const handleApply = async () => {
    if (!applyInput.trim()) return;
    try {
      await applyMutation.mutateAsync(applyInput.trim());
      setApplySuccess("Referral code applied successfully!");
      setApplyInput("");
      setTimeout(() => setApplySuccess(null), 4e3);
    } catch (err) {
      setApplySuccess(
        err instanceof Error ? err.message : "Failed to apply code"
      );
      setTimeout(() => setApplySuccess(null), 4e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-5 w-5 text-[#00D9FF]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "Referral" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between gap-3 p-3 rounded-xl border border-dashed neon-border bg-[#00D9FF]/5",
          "data-ocid": "dashboard.referral.code",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl md:text-2xl font-bold text-foreground tracking-wider", children: code || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleCopy,
                disabled: !code,
                className: "shrink-0 text-[#00D9FF] hover:bg-[#00D9FF]/10",
                "data-ocid": "dashboard.referral.copy_button",
                children: [
                  copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5", children: copied ? "Copied!" : "Copy" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Share your code and earn a free wash when your friend books." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Enter referral code",
              value: applyInput,
              onChange: (e) => setApplyInput(e.target.value),
              className: "bg-background/50 border-white/10 text-foreground placeholder:text-muted-foreground/50",
              "data-ocid": "dashboard.referral.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleApply,
              disabled: applyMutation.isPending || !applyInput.trim(),
              className: "shrink-0 bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90",
              "data-ocid": "dashboard.referral.apply_button",
              children: applyMutation.isPending ? "..." : "Apply"
            }
          )
        ] }),
        applySuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: `text-xs ${applySuccess.includes("success") ? "text-emerald-400" : "text-red-400"}`,
            children: applySuccess
          }
        )
      ] })
    ] })
  ] });
}
function DashboardPage() {
  const { isAuthenticated, principal, login } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useMyBookings();
  const { data: membership, isLoading: membershipLoading } = useMyMembership();
  const { data: referralCode, isLoading: referralLoading } = useMyReferralCode();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoginGate, { onLogin: login }) });
  }
  const rewardPoints = membership ? Number(membership.rewardPoints) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 md:space-y-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WelcomeHeader,
      {
        principal: (principal == null ? void 0 : principal.toText()) ?? null,
        hasMembership: !!membership
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.membership.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      MembershipCard,
      {
        membership,
        isLoading: membershipLoading
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.upcoming.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingBookings, { bookings, isLoading: bookingsLoading }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.history.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingHistory, { bookings, isLoading: bookingsLoading }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.rewards.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RewardsCard, { points: rewardPoints, isLoading: membershipLoading }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReferralCard, { code: referralCode, isLoading: referralLoading })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "dashboard.quick_book.button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow", children: [
        "Book a Wash",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", "data-ocid": "dashboard.view_services.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "border-white/10 text-foreground hover:bg-white/5 hover:border-[#00D9FF]/30",
          children: "View Services"
        }
      ) })
    ] })
  ] }) });
}
export {
  DashboardPage as default
};
