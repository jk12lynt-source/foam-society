import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useApplyReferralCode,
  useMyBookings,
  useMyMembership,
  useMyReferralCode,
} from "@/hooks/useBackend";
import {
  BOOKING_STATUS_LABELS,
  BookingStatus,
  SERVICE_PACKAGE_LABELS,
} from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Calendar,
  Car,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Droplets,
  Gift,
  MapPin,
  Share2,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

function truncatePrincipal(principal: string | null): string {
  if (!principal) return "Member";
  if (principal.length <= 16) return principal;
  return `${principal.slice(0, 8)}...${principal.slice(-4)}`;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(timeStr: string): string {
  const [h, m] = timeStr.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return `${hr}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function statusBadgeColor(status: BookingStatus): string {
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

function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium ${statusBadgeColor(status)}`}
    >
      {BOOKING_STATUS_LABELS[status]}
    </Badge>
  );
}

/* ───────── Login Gate ───────── */

function LoginGate({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="glass-card rounded-2xl p-8 md:p-12 max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-[#00D9FF]/10 flex items-center justify-center">
            <Droplets className="h-8 w-8 text-[#00D9FF]" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Sign In to View Your Dashboard
          </h2>
          <p className="text-muted-foreground text-sm">
            Access your bookings, membership, and rewards in one place.
          </p>
        </div>
        <Button
          onClick={onLogin}
          className="w-full bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow h-12 text-base"
          data-ocid="dashboard.login_button"
        >
          Connect with Internet Identity
        </Button>
      </div>
    </div>
  );
}

/* ───────── Welcome Header ───────── */

function WelcomeHeader({
  principal,
  hasMembership,
}: {
  principal: string | null;
  hasMembership: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          Welcome back,{" "}
          <span className="neon-text">{truncatePrincipal(principal)}</span>
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Here&apos;s everything about your Foam Society account.
        </p>
      </div>
      <Badge
        variant="outline"
        className={`self-start sm:self-auto text-xs font-medium px-3 py-1 ${
          hasMembership
            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {hasMembership ? "Active Member" : "No Active Plan"}
      </Badge>
    </div>
  );
}

/* ───────── Membership Card ───────── */

function MembershipCard({
  membership,
  isLoading,
}: {
  membership: import("@/types").Membership | null | undefined;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-16 w-32" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="glass-card rounded-2xl p-6 md:p-8 text-center space-y-4">
        <div className="flex justify-center">
          <div className="h-14 w-14 rounded-full bg-muted/50 flex items-center justify-center">
            <Sparkles className="h-7 w-7 text-muted-foreground" />
          </div>
        </div>
        <h3 className="font-display text-xl font-semibold text-foreground">
          No Active Plan
        </h3>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          Unlock unlimited washes, priority booking, and exclusive rewards with
          a Foam Society membership.
        </p>
        <Link to="/services" data-ocid="dashboard.browse_plans.button">
          <Button className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow">
            Browse Plans
          </Button>
        </Link>
      </div>
    );
  }

  const totalWashes =
    membership.plan === "Basic" ? 4 : membership.plan === "Premium" ? 8 : 12;
  const remaining = Number(membership.remainingWashes);
  const progress = Math.max(0, Math.min(100, (remaining / totalWashes) * 100));
  const renewalDate = new Date(Number(membership.renewalDate) / 1_000_000);

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
            Current Plan
          </p>
          <h3 className="font-display text-2xl font-bold text-foreground mt-1">
            {membership.plan} Membership
          </h3>
        </div>
        <div className="h-12 w-12 rounded-full bg-[#00D9FF]/10 flex items-center justify-center">
          <Award className="h-6 w-6 text-[#00D9FF]" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Remaining Washes</p>
          <p className="font-display text-4xl font-bold neon-text">
            {remaining}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Reward Points</p>
          <p className="font-display text-4xl font-bold neon-text">
            {Number(membership.rewardPoints)}
          </p>
        </div>
        <div className="space-y-1 col-span-2 md:col-span-1">
          <p className="text-xs text-muted-foreground">Renews On</p>
          <p className="font-display text-lg font-semibold text-foreground">
            {renewalDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {remaining} of {totalWashes} washes left
          </span>
          <span className="text-[#00D9FF] font-medium">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00D9FF]/60 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/* ───────── Upcoming Bookings ───────── */

function UpcomingBookings({
  bookings,
  isLoading,
}: {
  bookings: import("@/types").Booking[] | undefined;
  isLoading: boolean;
}) {
  const upcoming = useMemo(() => {
    if (!bookings) return [];
    return bookings
      .filter(
        (b) =>
          b.status === BookingStatus.Pending ||
          b.status === BookingStatus.Confirmed,
      )
      .slice(0, 5);
  }, [bookings]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Calendar className="h-5 w-5 text-[#00D9FF]" />
        <h2 className="font-display text-xl font-semibold text-foreground">
          Upcoming Bookings
        </h2>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : upcoming.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            No upcoming bookings
          </h3>
          <p className="text-muted-foreground text-sm">
            Your schedule is clear. Time for a foam wash?
          </p>
          <Link to="/booking" data-ocid="dashboard.book_now.button">
            <Button className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow">
              Book Now
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {upcoming.map((booking, idx) => (
            <div
              key={String(booking.id)}
              className="glass-card rounded-xl p-4 md:p-5 space-y-3 hover:border-[#00D9FF]/30 transition-smooth"
              data-ocid={`dashboard.upcoming.item.${idx + 1}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Car className="h-4 w-4 text-[#00D9FF] shrink-0" />
                    <span className="font-medium text-foreground text-sm truncate">
                      {SERVICE_PACKAGE_LABELS[booking.package]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {formatDate(booking.slot.date)} &middot;{" "}
                      {formatTime(booking.slot.time)}
                    </span>
                  </div>
                </div>
                <StatusBadge status={booking.status} />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{booking.address}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────── Booking History ───────── */

function BookingHistory({
  bookings,
  isLoading,
}: {
  bookings: import("@/types").Booking[] | undefined;
  isLoading: boolean;
}) {
  const past = useMemo(() => {
    if (!bookings) return [];
    return bookings.filter(
      (b) =>
        b.status === BookingStatus.Completed ||
        b.status === BookingStatus.Cancelled,
    );
  }, [bookings]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-[#00D9FF]" />
        <h2 className="font-display text-xl font-semibold text-foreground">
          Past Bookings
        </h2>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : past.length === 0 ? (
        <div className="glass-card rounded-2xl p-6 text-center">
          <p className="text-muted-foreground text-sm">
            No past bookings yet. Your history will appear here.
          </p>
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="divide-y divide-white/5">
            {past.map((booking, idx) => (
              <div
                key={String(booking.id)}
                className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-smooth"
                data-ocid={`dashboard.history.item.${idx + 1}`}
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {SERVICE_PACKAGE_LABELS[booking.package]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(booking.slot.date)}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-semibold text-foreground">
                    ₹{Number(booking.totalAmount)}
                  </span>
                  <StatusBadge status={booking.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────── Rewards Card ───────── */

function RewardsCard({
  points,
  isLoading,
}: {
  points: number;
  isLoading: boolean;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Gift className="h-5 w-5 text-[#00D9FF]" />
        <h3 className="font-display text-lg font-semibold text-foreground">
          Rewards
        </h3>
      </div>

      {isLoading ? (
        <Skeleton className="h-14 w-24" />
      ) : (
        <p className="font-display text-5xl font-bold neon-text">{points}</p>
      )}

      <div className="space-y-2 text-sm text-muted-foreground">
        <p>1 point = ₹1 off your next booking</p>
        <p className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
          Earn 10 points per wash
        </p>
      </div>
    </div>
  );
}

/* ───────── Referral Card ───────── */

function ReferralCard({
  code,
  isLoading,
}: {
  code: string | undefined;
  isLoading: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [applyInput, setApplyInput] = useState("");
  const [applySuccess, setApplySuccess] = useState<string | null>(null);
  const applyMutation = useApplyReferralCode();

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApply = async () => {
    if (!applyInput.trim()) return;
    try {
      await applyMutation.mutateAsync(applyInput.trim());
      setApplySuccess("Referral code applied successfully!");
      setApplyInput("");
      setTimeout(() => setApplySuccess(null), 4000);
    } catch (err) {
      setApplySuccess(
        err instanceof Error ? err.message : "Failed to apply code",
      );
      setTimeout(() => setApplySuccess(null), 4000);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Share2 className="h-5 w-5 text-[#00D9FF]" />
        <h3 className="font-display text-lg font-semibold text-foreground">
          Referral
        </h3>
      </div>

      {isLoading ? (
        <Skeleton className="h-12 w-full" />
      ) : (
        <div className="space-y-3">
          <div
            className="flex items-center justify-between gap-3 p-3 rounded-xl border border-dashed neon-border bg-[#00D9FF]/5"
            data-ocid="dashboard.referral.code"
          >
            <span className="font-display text-xl md:text-2xl font-bold text-foreground tracking-wider">
              {code || "—"}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              disabled={!code}
              className="shrink-0 text-[#00D9FF] hover:bg-[#00D9FF]/10"
              data-ocid="dashboard.referral.copy_button"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span className="ml-1.5">{copied ? "Copied!" : "Copy"}</span>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Share your code and earn a free wash when your friend books.
          </p>

          <div className="space-y-2 pt-2">
            <div className="flex gap-2">
              <Input
                placeholder="Enter referral code"
                value={applyInput}
                onChange={(e) => setApplyInput(e.target.value)}
                className="bg-background/50 border-white/10 text-foreground placeholder:text-muted-foreground/50"
                data-ocid="dashboard.referral.input"
              />
              <Button
                onClick={handleApply}
                disabled={applyMutation.isPending || !applyInput.trim()}
                className="shrink-0 bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90"
                data-ocid="dashboard.referral.apply_button"
              >
                {applyMutation.isPending ? "..." : "Apply"}
              </Button>
            </div>
            {applySuccess && (
              <p
                className={`text-xs ${
                  applySuccess.includes("success")
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {applySuccess}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────── Main Dashboard Page ───────── */

export default function DashboardPage() {
  const { isAuthenticated, principal, login } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useMyBookings();
  const { data: membership, isLoading: membershipLoading } = useMyMembership();
  const { data: referralCode, isLoading: referralLoading } =
    useMyReferralCode();

  if (!isAuthenticated) {
    return (
      <Layout>
        <LoginGate onLogin={login} />
      </Layout>
    );
  }

  const rewardPoints = membership ? Number(membership.rewardPoints) : 0;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 md:space-y-12">
        {/* Welcome Header */}
        <WelcomeHeader
          principal={principal?.toText() ?? null}
          hasMembership={!!membership}
        />

        {/* Membership Plan */}
        <section data-ocid="dashboard.membership.section">
          <MembershipCard
            membership={membership}
            isLoading={membershipLoading}
          />
        </section>

        {/* Upcoming Bookings */}
        <section data-ocid="dashboard.upcoming.section">
          <UpcomingBookings bookings={bookings} isLoading={bookingsLoading} />
        </section>

        {/* Booking History */}
        <section data-ocid="dashboard.history.section">
          <BookingHistory bookings={bookings} isLoading={bookingsLoading} />
        </section>

        {/* Rewards & Referral */}
        <section data-ocid="dashboard.rewards.section">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <RewardsCard points={rewardPoints} isLoading={membershipLoading} />
            <ReferralCard code={referralCode} isLoading={referralLoading} />
          </div>
        </section>

        {/* Quick Actions */}
        <section className="flex flex-wrap gap-3">
          <Link to="/booking" data-ocid="dashboard.quick_book.button">
            <Button className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow">
              Book a Wash
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
          <Link to="/services" data-ocid="dashboard.view_services.button">
            <Button
              variant="outline"
              className="border-white/10 text-foreground hover:bg-white/5 hover:border-[#00D9FF]/30"
            >
              View Services
            </Button>
          </Link>
        </section>
      </div>
    </Layout>
  );
}
