import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import {
  useAllBookings,
  useAllCoupons,
  useAllCustomers,
  useCreateCoupon,
  useRevenueStats,
  useToggleCoupon,
  useUpdateBookingStatus,
} from "@/hooks/useBackend";
import {
  BOOKING_STATUS_LABELS,
  BookingStatus,
  MEMBERSHIP_PLAN_LABELS,
  SERVICE_PACKAGE_LABELS,
  VEHICLE_TYPE_LABELS,
} from "@/types";
import {
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  Loader2,
  LogIn,
  MapPin,
  Package,
  Search,
  ShieldAlert,
  Ticket,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function truncatePrincipal(p: string) {
  if (p.length <= 16) return p;
  return `${p.slice(0, 8)}…${p.slice(-8)}`;
}

function formatDate(ts: bigint) {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function _formatTime(ts: bigint) {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function formatCurrency(n: bigint) {
  return `₹${Number(n).toLocaleString("en-IN")}`;
}

/* ─── Login Gate ─── */
function LoginGate() {
  const { login } = useAuth();
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="glass-card rounded-2xl p-8 max-w-sm w-full text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#00D9FF]/10 flex items-center justify-center">
          <LogIn className="h-6 w-6 text-[#00D9FF]" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-foreground">
            Admin Access
          </h2>
          <p className="text-sm text-muted-foreground">
            Please sign in with Internet Identity to access the admin panel.
          </p>
        </div>
        <Button
          onClick={login}
          className="w-full bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow"
          data-ocid="admin.login.button"
        >
          Sign In
        </Button>
      </div>
    </div>
  );
}

function AccessDenied() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="glass-card rounded-2xl p-8 max-w-sm w-full text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
          <ShieldAlert className="h-6 w-6 text-destructive" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-destructive">
            Access Denied
          </h2>
          <p className="text-sm text-muted-foreground">
            Admin privileges are required to view this page.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Bookings Tab ─── */
function BookingsTab() {
  const { data: bookings = [], isLoading } = useAllBookings();
  const updateStatus = useUpdateBookingStatus();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    const matchesSearch =
      search.trim() === "" ||
      b.address.toLowerCase().includes(search.toLowerCase()) ||
      SERVICE_PACKAGE_LABELS[b.package]
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      b.customerId.toText().toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const thisMonthRevenue = bookings
    .filter((b) => {
      const now = new Date();
      const d = new Date(Number(b.createdAt) / 1_000_000);
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    })
    .reduce((sum, b) => sum + Number(b.totalAmount), 0);

  const statusOptions: BookingStatus[] = [
    BookingStatus.Pending,
    BookingStatus.Confirmed,
    BookingStatus.InProgress,
    BookingStatus.Completed,
    BookingStatus.Cancelled,
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" />
            <span>Total Bookings</span>
          </div>
          <p className="font-display text-3xl font-bold neon-text">{total}</p>
        </div>
        <div className="glass-card rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Clock className="h-4 w-4" />
            <span>Pending</span>
          </div>
          <p className="font-display text-3xl font-bold text-[#00D9FF]">
            {pending}
          </p>
        </div>
        <div className="glass-card rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <IndianRupee className="h-4 w-4" />
            <span>This Month Revenue</span>
          </div>
          <p className="font-display text-3xl font-bold neon-text">
            {formatCurrency(BigInt(thisMonthRevenue))}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bookings…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-background/50 border-white/10"
            data-ocid="admin.bookings.search_input"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger
            className="w-full sm:w-44 bg-background/50 border-white/10"
            data-ocid="admin.bookings.status_filter"
          >
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statusOptions.map((s) => (
              <SelectItem key={s} value={s}>
                {BOOKING_STATUS_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center space-y-3">
          <Calendar className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="text-muted-foreground">No bookings found.</p>
        </div>
      ) : (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">ID</TableHead>
                  <TableHead className="text-muted-foreground">
                    Customer
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Service
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Date / Time
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Address
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Status
                  </TableHead>
                  <TableHead className="text-muted-foreground text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((b, idx) => (
                  <TableRow
                    key={String(b.id)}
                    className="border-white/5 hover:bg-white/5 transition-smooth"
                    data-ocid={`admin.bookings.item.${idx + 1}`}
                  >
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      #{String(b.id).slice(-6)}
                    </TableCell>
                    <TableCell className="text-sm">
                      {truncatePrincipal(b.customerId.toText())}
                    </TableCell>
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1.5">
                        <Package className="h-3.5 w-3.5 text-[#00D9FF]" />
                        {SERVICE_PACKAGE_LABELS[b.package]}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {VEHICLE_TYPE_LABELS[b.vehicleType]}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        {b.slot.date}
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Clock className="h-3 w-3" />
                        {b.slot.time}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm max-w-[200px]">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <span className="truncate">{b.address}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          b.status === "Completed"
                            ? "bg-green-500/10 text-green-400"
                            : b.status === "Cancelled"
                              ? "bg-destructive/10 text-destructive"
                              : b.status === "InProgress"
                                ? "bg-[#00D9FF]/10 text-[#00D9FF]"
                                : b.status === "Confirmed"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {b.status === "Completed" && (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {b.status === "Cancelled" && (
                          <XCircle className="h-3 w-3" />
                        )}
                        {BOOKING_STATUS_LABELS[b.status]}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Select
                        value={b.status}
                        onValueChange={async (val) => {
                          try {
                            await updateStatus.mutateAsync({
                              id: b.id,
                              status: val as BookingStatus,
                            });
                            toast.success("Status updated");
                          } catch {
                            toast.error("Failed to update status");
                          }
                        }}
                        disabled={updateStatus.isPending}
                      >
                        <SelectTrigger
                          className="w-32 h-8 text-xs bg-background/50 border-white/10"
                          data-ocid={`admin.bookings.status_select.${idx + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((s) => (
                            <SelectItem key={s} value={s}>
                              {BOOKING_STATUS_LABELS[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Customers Tab ─── */
function CustomersTab() {
  const { data: customers = [], isLoading } = useAllCustomers();

  return (
    <div className="space-y-6">
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
        </div>
      ) : customers.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center space-y-3">
          <Users className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="text-muted-foreground">No customers yet.</p>
        </div>
      ) : (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">
                    Principal
                  </TableHead>
                  <TableHead className="text-muted-foreground">Name</TableHead>
                  <TableHead className="text-muted-foreground">Phone</TableHead>
                  <TableHead className="text-muted-foreground">Email</TableHead>
                  <TableHead className="text-muted-foreground text-right">
                    Total Bookings
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Membership
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Registered
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((c, idx) => (
                  <TableRow
                    key={c.id.toText()}
                    className="border-white/5 hover:bg-white/5 transition-smooth"
                    data-ocid={`admin.customers.item.${idx + 1}`}
                  >
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {truncatePrincipal(c.id.toText())}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {c.name}
                    </TableCell>
                    <TableCell className="text-sm">{c.phone}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {c.email}
                    </TableCell>
                    <TableCell className="text-sm text-right font-medium">
                      {Number(c.totalBookings)}
                    </TableCell>
                    <TableCell>
                      {c.membership ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#00D9FF]/10 text-[#00D9FF]">
                          {MEMBERSHIP_PLAN_LABELS[c.membership]}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(c.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Revenue Tab ─── */
function RevenueTab() {
  const { data: stats, isLoading } = useRevenueStats();

  const metrics = [
    {
      label: "Total Revenue",
      value: stats ? formatCurrency(stats.totalRevenue) : "—",
      subtitle: "Lifetime earnings",
      icon: IndianRupee,
    },
    {
      label: "Bookings This Month",
      value: stats ? String(stats.bookingsThisMonth) : "—",
      subtitle: "Monthly volume",
      icon: Calendar,
    },
    {
      label: "Average Order Value",
      value: stats ? formatCurrency(stats.averageOrderValue) : "—",
      subtitle: "Per booking",
      icon: Package,
    },
    {
      label: "Active Memberships",
      value: stats ? String(stats.activeMemberships) : "—",
      subtitle: "Subscribed customers",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div
            key={m.label}
            className="glass-card rounded-xl p-6 space-y-4"
            data-ocid={`admin.revenue.card.${idx + 1}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{m.label}</span>
              <m.icon className="h-4 w-4 text-[#00D9FF]" />
            </div>
            {isLoading ? (
              <Skeleton className="h-10 w-32 bg-white/5" />
            ) : (
              <p className="font-display text-3xl font-bold neon-text">
                {m.value}
              </p>
            )}
            <p className="text-xs text-muted-foreground">{m.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Coupons Tab ─── */
function CouponsTab() {
  const { data: coupons = [], isLoading } = useAllCoupons();
  const createCoupon = useCreateCoupon();
  const toggleCoupon = useToggleCoupon();

  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [expiry, setExpiry] = useState("");
  const [maxUsage, setMaxUsage] = useState("");

  const handleCreate = async () => {
    const d = Number.parseInt(discount, 10);
    const mu = Number.parseInt(maxUsage, 10);
    if (!code.trim() || Number.isNaN(d) || d < 1 || d > 99) {
      toast.error("Enter a valid discount (1-99%)");
      return;
    }
    if (!expiry) {
      toast.error("Select an expiry date");
      return;
    }
    if (Number.isNaN(mu) || mu < 1) {
      toast.error("Enter a valid max usage count");
      return;
    }
    try {
      await createCoupon.mutateAsync({
        code: code.trim().toUpperCase(),
        discountPercent: BigInt(d),
        expiryDate: BigInt(new Date(expiry).getTime()) * BigInt(1_000_000),
        maxUsage: BigInt(mu),
      });
      toast.success("Coupon created");
      setCode("");
      setDiscount("");
      setExpiry("");
      setMaxUsage("");
    } catch {
      toast.error("Failed to create coupon");
    }
  };

  return (
    <div className="space-y-6">
      {/* Create Form */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
          <Ticket className="h-5 w-5 text-[#00D9FF]" />
          Create Coupon
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Code</Label>
            <Input
              placeholder="e.g. FOAM20"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="bg-background/50 border-white/10 uppercase"
              data-ocid="admin.coupons.code_input"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Discount %</Label>
            <Input
              type="number"
              min={1}
              max={99}
              placeholder="1-99"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="bg-background/50 border-white/10"
              data-ocid="admin.coupons.discount_input"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Expiry Date</Label>
            <Input
              type="date"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="bg-background/50 border-white/10"
              data-ocid="admin.coupons.expiry_input"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">Max Usage</Label>
            <Input
              type="number"
              min={1}
              placeholder="e.g. 100"
              value={maxUsage}
              onChange={(e) => setMaxUsage(e.target.value)}
              className="bg-background/50 border-white/10"
              data-ocid="admin.coupons.max_usage_input"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            onClick={handleCreate}
            disabled={createCoupon.isPending}
            className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow"
            data-ocid="admin.coupons.create_button"
          >
            {createCoupon.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Create Coupon
          </Button>
        </div>
      </div>

      {/* Coupons Table */}
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
        </div>
      ) : coupons.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center space-y-3">
          <Ticket className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="text-muted-foreground">No coupons created yet.</p>
        </div>
      ) : (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Code</TableHead>
                  <TableHead className="text-muted-foreground">
                    Discount
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Expiry
                  </TableHead>
                  <TableHead className="text-muted-foreground">Usage</TableHead>
                  <TableHead className="text-muted-foreground text-right">
                    Active
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coupons.map((c, idx) => (
                  <TableRow
                    key={c.code}
                    className="border-white/5 hover:bg-white/5 transition-smooth"
                    data-ocid={`admin.coupons.item.${idx + 1}`}
                  >
                    <TableCell className="font-mono text-sm font-medium">
                      {c.code}
                    </TableCell>
                    <TableCell className="text-sm">
                      <span className="neon-text font-semibold">
                        {Number(c.discountPercent)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(c.expiryDate)}
                    </TableCell>
                    <TableCell className="text-sm">
                      {Number(c.usageCount)} / {Number(c.maxUsage)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Switch
                        checked={c.isActive}
                        onCheckedChange={async (active) => {
                          try {
                            await toggleCoupon.mutateAsync({
                              code: c.code,
                              active,
                            });
                            toast.success(
                              active
                                ? "Coupon activated"
                                : "Coupon deactivated",
                            );
                          } catch {
                            toast.error("Failed to toggle coupon");
                          }
                        }}
                        disabled={toggleCoupon.isPending}
                        data-ocid={`admin.coupons.toggle.${idx + 1}`}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Main Admin Page ─── */
export default function AdminPage() {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    return (
      <Layout>
        <LoginGate />
      </Layout>
    );
  }
  if (!isAdmin) {
    return (
      <Layout>
        <AccessDenied />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-6 w-6 text-[#00D9FF]" />
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Admin Panel
          </h1>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="bookings" className="w-full">
          <TabsList className="glass-card border-white/10 mb-6 flex-wrap h-auto gap-1 p-1">
            <TabsTrigger
              value="bookings"
              className="data-[state=active]:bg-[#00D9FF] data-[state=active]:text-black"
              data-ocid="admin.tab.bookings"
            >
              <Calendar className="h-4 w-4 mr-1.5" />
              Bookings
            </TabsTrigger>
            <TabsTrigger
              value="customers"
              className="data-[state=active]:bg-[#00D9FF] data-[state=active]:text-black"
              data-ocid="admin.tab.customers"
            >
              <Users className="h-4 w-4 mr-1.5" />
              Customers
            </TabsTrigger>
            <TabsTrigger
              value="revenue"
              className="data-[state=active]:bg-[#00D9FF] data-[state=active]:text-black"
              data-ocid="admin.tab.revenue"
            >
              <IndianRupee className="h-4 w-4 mr-1.5" />
              Revenue
            </TabsTrigger>
            <TabsTrigger
              value="coupons"
              className="data-[state=active]:bg-[#00D9FF] data-[state=active]:text-black"
              data-ocid="admin.tab.coupons"
            >
              <Ticket className="h-4 w-4 mr-1.5" />
              Coupons
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <BookingsTab />
          </TabsContent>
          <TabsContent value="customers">
            <CustomersTab />
          </TabsContent>
          <TabsContent value="revenue">
            <RevenueTab />
          </TabsContent>
          <TabsContent value="coupons">
            <CouponsTab />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
