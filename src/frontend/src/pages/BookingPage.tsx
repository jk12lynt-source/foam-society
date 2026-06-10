import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateBooking,
  useRegisterCustomer,
  useValidateCoupon,
} from "@/hooks/useBackend";
import {
  SERVICE_PACKAGE_DESCRIPTIONS,
  SERVICE_PACKAGE_LABELS,
  SERVICE_PRICES,
  ServicePackage,
  VEHICLE_TYPE_LABELS,
  VehicleType,
} from "@/types";
import { useSearch } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Shield,
  Sparkles,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface BookingState {
  vehicleType: VehicleType | null;
  package: ServicePackage | null;
  date: string;
  time: string;
  address: string;
  coords: { lat: number; lng: number } | null;
  couponCode: string;
  discountPercent: number;
  whatsapp: string;
}

const STEPS = [
  { id: 1, title: "Vehicle" },
  { id: 2, title: "Package" },
  { id: 3, title: "Date & Time" },
  { id: 4, title: "Address" },
  { id: 5, title: "Summary" },
];

const VEHICLE_OPTIONS: {
  type: VehicleType;
  icon: React.ReactNode;
  desc: string;
}[] = [
  {
    type: VehicleType.Sedan,
    icon: <Car className="h-8 w-8" />,
    desc: "Standard cars up to 4.5m",
  },
  {
    type: VehicleType.SUV,
    icon: <Car className="h-8 w-8" />,
    desc: "Large family vehicles & crossovers",
  },
  {
    type: VehicleType.Hatchback,
    icon: <Car className="h-8 w-8" />,
    desc: "Compact city cars up to 4m",
  },
  {
    type: VehicleType.Truck,
    icon: <Truck className="h-8 w-8" />,
    desc: "Pickup trucks & commercial vehicles",
  },
];

const PACKAGE_OPTIONS: {
  pkg: ServicePackage;
  price: number;
  features: string[];
  duration: string;
  icon: React.ReactNode;
}[] = [
  {
    pkg: ServicePackage.FoamFunBasic,
    price: SERVICE_PRICES.FoamFunBasic,
    features: [
      "Exterior foam wash",
      "Hand dry finish",
      "Tire cleaning",
      "Window wipe",
    ],
    duration: "30 min",
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    pkg: ServicePackage.FoamFunPremium,
    price: SERVICE_PRICES.FoamFunPremium,
    features: [
      "Exterior & interior foam",
      "Tire dressing",
      "Glass polish",
      "Dashboard clean",
    ],
    duration: "60 min",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    pkg: ServicePackage.FoamFunPro,
    price: SERVICE_PRICES.FoamFunPro,
    features: [
      "Clay bar treatment",
      "Wax sealant",
      "Interior sanitization",
      "Leather conditioning",
    ],
    duration: "90 min",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    pkg: ServicePackage.MonthlyMembership,
    price: SERVICE_PRICES.MonthlyMembership,
    features: [
      "Unlimited washes/month",
      "Priority booking",
      "Exclusive perks",
      "Free add-ons",
    ],
    duration: "Monthly",
    icon: <Crown className="h-6 w-6" />,
  },
];

function generateNext14Days(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = 9; h <= 18; h++) {
    slots.push(`${h}:00`);
    if (h !== 18) slots.push(`${h}:30`);
  }
  return slots;
}

function formatDateLabel(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round(
    (d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" });
}

function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function generateBookingId(): string {
  return `FS${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function BookingPage() {
  const search = useSearch({ from: "/booking" }) as { package?: string };
  const [step, setStep] = useState(1);
  const [bookingState, setBookingState] = useState<BookingState>({
    vehicleType: null,
    package: null,
    date: "",
    time: "",
    address: "",
    coords: null,
    couponCode: "",
    discountPercent: 0,
    whatsapp: "",
  });
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [locating, setLocating] = useState(false);

  const createBooking = useCreateBooking();
  const validateCoupon = useValidateCoupon();
  const registerCustomer = useRegisterCustomer();

  /* Pre-select package from query param */
  useEffect(() => {
    const pkgParam = search.package;
    if (
      pkgParam &&
      [
        "FoamFunBasic",
        "FoamFunPremium",
        "FoamFunPro",
        "MonthlyMembership",
      ].includes(pkgParam)
    ) {
      setBookingState((prev) => ({
        ...prev,
        package: pkgParam as unknown as ServicePackage,
      }));
    }
  }, [search.package]);

  const updateState = useCallback(
    <K extends keyof BookingState>(key: K, value: BookingState[K]) => {
      setBookingState((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const canProceed = useCallback(() => {
    switch (step) {
      case 1:
        return !!bookingState.vehicleType;
      case 2:
        return !!bookingState.package;
      case 3:
        return !!bookingState.date && !!bookingState.time;
      case 4:
        return bookingState.address.trim().length > 5;
      case 5:
        return bookingState.whatsapp.trim().length >= 10;
      default:
        return true;
    }
  }, [step, bookingState]);

  const handleNext = () => {
    if (canProceed() && step < 5) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleConfirm = async () => {
    if (!canProceed()) return;
    try {
      await registerCustomer.mutateAsync({
        name: "Guest",
        phone: bookingState.whatsapp,
        email: "",
      });
      const _result = await createBooking.mutateAsync({
        vehicleType: bookingState.vehicleType!,
        package: bookingState.package!,
        slot: { date: bookingState.date, time: bookingState.time },
        address: bookingState.address,
        couponCode: bookingState.couponCode || undefined,
      });
      setBookingId(generateBookingId());
      setStep(6);
      toast.success("Booking confirmed successfully!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Booking failed");
    }
  };

  const handleApplyCoupon = async () => {
    if (!bookingState.couponCode.trim()) return;
    setCouponError("");
    try {
      const discount = await validateCoupon.mutateAsync(
        bookingState.couponCode.trim(),
      );
      updateState("discountPercent", Number(discount));
      toast.success(`Coupon applied! ${discount}% off`);
    } catch (err) {
      setCouponError(err instanceof Error ? err.message : "Invalid coupon");
      updateState("discountPercent", 0);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        updateState("coords", { lat: latitude, lng: longitude });
        updateState(
          "address",
          `Location detected: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        );
        setLocating(false);
        toast.success("Location captured");
      },
      () => {
        setLocating(false);
        toast.error("Unable to get location");
      },
    );
  };

  const subtotal = bookingState.package
    ? SERVICE_PRICES[bookingState.package]
    : 0;
  const discountAmount = Math.round(
    (subtotal * bookingState.discountPercent) / 100,
  );
  const total = subtotal - discountAmount;

  const resetForm = () => {
    setBookingState({
      vehicleType: null,
      package: null,
      date: "",
      time: "",
      address: "",
      coords: null,
      couponCode: "",
      discountPercent: 0,
      whatsapp: "",
    });
    setBookingId(null);
    setCouponError("");
    setStep(1);
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-background py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Progress Bar */}
          {step <= 5 && (
            <div className="mb-8" data-ocid="booking.progress_bar">
              <div className="flex items-center justify-between">
                {STEPS.map((s, idx) => (
                  <div
                    key={s.id}
                    className="flex items-center flex-1 last:flex-none"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-smooth ${
                          step > s.id
                            ? "bg-[#00D9FF] text-black"
                            : step === s.id
                              ? "bg-[#00D9FF]/20 text-[#00D9FF] neon-border border"
                              : "bg-muted text-muted-foreground border border-border"
                        }`}
                      >
                        {step > s.id ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          s.id
                        )}
                      </div>
                      <span
                        className={`text-xs mt-1 hidden sm:block ${
                          step >= s.id
                            ? "text-[#00D9FF]"
                            : "text-muted-foreground"
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                    {idx < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 transition-smooth ${
                          step > s.id ? "bg-[#00D9FF]" : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && (
                <StepVehicle
                  selected={bookingState.vehicleType}
                  onSelect={(v) => updateState("vehicleType", v)}
                />
              )}
              {step === 2 && (
                <StepPackage
                  selected={bookingState.package}
                  onSelect={(p) => updateState("package", p)}
                />
              )}
              {step === 3 && (
                <StepDateTime
                  date={bookingState.date}
                  time={bookingState.time}
                  onDateChange={(d) => updateState("date", d)}
                  onTimeChange={(t) => updateState("time", t)}
                />
              )}
              {step === 4 && (
                <StepAddress
                  address={bookingState.address}
                  couponCode={bookingState.couponCode}
                  couponError={couponError}
                  validating={validateCoupon.isPending}
                  locating={locating}
                  onAddressChange={(a) => updateState("address", a)}
                  onCouponChange={(c) => updateState("couponCode", c)}
                  onApplyCoupon={handleApplyCoupon}
                  onUseLocation={handleUseLocation}
                />
              )}
              {step === 5 && (
                <StepSummary
                  state={bookingState}
                  subtotal={subtotal}
                  discountAmount={discountAmount}
                  total={total}
                  onWhatsappChange={(w) => updateState("whatsapp", w)}
                  confirming={
                    createBooking.isPending || registerCustomer.isPending
                  }
                />
              )}
              {step === 6 && bookingId && (
                <StepSuccess
                  bookingId={bookingId}
                  state={bookingState}
                  onReset={resetForm}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {step <= 5 && (
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={step === 1}
                className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                data-ocid="booking.back_button"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>

              {step < 5 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow disabled:opacity-50"
                  data-ocid="booking.next_button"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleConfirm}
                  disabled={
                    !canProceed() ||
                    createBooking.isPending ||
                    registerCustomer.isPending
                  }
                  className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow disabled:opacity-50"
                  data-ocid="booking.confirm_button"
                >
                  {createBooking.isPending || registerCustomer.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Confirm Booking
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 1 — Vehicle                                                   */
/* ------------------------------------------------------------------ */

function StepVehicle({
  selected,
  onSelect,
}: {
  selected: VehicleType | null;
  onSelect: (v: VehicleType) => void;
}) {
  return (
    <div data-ocid="booking.step.vehicle">
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        What&apos;s your vehicle type?
      </h2>
      <p className="text-muted-foreground mb-6">
        Select the category that best matches your ride
      </p>

      <div className="grid grid-cols-2 gap-4">
        {VEHICLE_OPTIONS.map((opt) => {
          const isSelected = selected === opt.type;
          return (
            <button
              type="button"
              key={opt.type}
              onClick={() => onSelect(opt.type)}
              className={`glass-card rounded-xl p-6 text-left transition-smooth hover:bg-white/10 ${
                isSelected ? "neon-border" : ""
              }`}
              data-ocid={`booking.vehicle.${opt.type.toLowerCase()}`}
            >
              <div
                className={`mb-3 ${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`}
              >
                {opt.icon}
              </div>
              <h3 className="font-semibold text-foreground">
                {VEHICLE_TYPE_LABELS[opt.type]}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{opt.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 2 — Package                                                   */
/* ------------------------------------------------------------------ */

function StepPackage({
  selected,
  onSelect,
}: {
  selected: ServicePackage | null;
  onSelect: (p: ServicePackage) => void;
}) {
  return (
    <div data-ocid="booking.step.package">
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Choose your service
      </h2>
      <p className="text-muted-foreground mb-6">
        Pick the perfect wash for your vehicle
      </p>

      <div className="space-y-4">
        {PACKAGE_OPTIONS.map((opt) => {
          const isSelected = selected === opt.pkg;
          return (
            <button
              type="button"
              key={opt.pkg}
              onClick={() => onSelect(opt.pkg)}
              className={`w-full glass-card rounded-xl p-5 text-left transition-smooth hover:bg-white/10 ${
                isSelected ? "neon-border" : ""
              }`}
              data-ocid={`booking.package.${opt.pkg}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`}
                  >
                    {opt.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {SERVICE_PACKAGE_LABELS[opt.pkg]}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {SERVICE_PACKAGE_DESCRIPTIONS[opt.pkg]}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="neon-text text-lg font-bold">
                    {formatPrice(opt.price)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {opt.duration}
                  </p>
                </div>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-1">
                {opt.features.map((f) => (
                  <li
                    key={f}
                    className="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#00D9FF]" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 3 — Date & Time                                               */
/* ------------------------------------------------------------------ */

function StepDateTime({
  date,
  time,
  onDateChange,
  onTimeChange,
}: {
  date: string;
  time: string;
  onDateChange: (d: string) => void;
  onTimeChange: (t: string) => void;
}) {
  const days = generateNext14Days();
  const slots = generateTimeSlots();

  return (
    <div data-ocid="booking.step.datetime">
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        When should we arrive?
      </h2>
      <p className="text-muted-foreground mb-6">
        Pick a date and time slot that works for you
      </p>

      {/* Date picker */}
      <div className="mb-6">
        <label
          htmlFor="date-select"
          className="text-sm font-medium text-foreground flex items-center gap-2 mb-3"
        >
          <Calendar className="h-4 w-4 text-[#00D9FF]" />
          Select Date
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {days.map((d) => {
            const isSelected = date === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onDateChange(d)}
                className={`flex-shrink-0 glass-card rounded-lg px-4 py-3 text-center transition-smooth hover:bg-white/10 min-w-[4.5rem] ${
                  isSelected ? "neon-border" : ""
                }`}
                data-ocid={`booking.date.${d}`}
              >
                <p
                  className={`text-xs ${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`}
                >
                  {formatDateLabel(d)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <div>
        <label
          htmlFor="time-select"
          className="text-sm font-medium text-foreground flex items-center gap-2 mb-3"
        >
          <Clock className="h-4 w-4 text-[#00D9FF]" />
          Select Time
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {slots.map((slot) => {
            const isSelected = time === slot;
            const isPast =
              date === new Date().toISOString().split("T")[0] &&
              isSlotPast(slot);
            return (
              <button
                key={slot}
                type="button"
                onClick={() => !isPast && onTimeChange(slot)}
                disabled={isPast}
                className={`glass-card rounded-lg py-2 text-sm transition-smooth ${
                  isSelected
                    ? "neon-border text-[#00D9FF]"
                    : isPast
                      ? "opacity-30 cursor-not-allowed text-muted-foreground"
                      : "hover:bg-white/10 text-foreground"
                }`}
                data-ocid={`booking.time.${slot.replace(":", "_")}`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function isSlotPast(slot: string): boolean {
  const now = new Date();
  const [h, m] = slot.split(":").map(Number);
  const slotTime = new Date();
  slotTime.setHours(h, m, 0, 0);
  return slotTime < now;
}

/* ------------------------------------------------------------------ */
/*  Step 4 — Address                                                   */
/* ------------------------------------------------------------------ */

function StepAddress({
  address,
  couponCode,
  couponError,
  validating,
  locating,
  onAddressChange,
  onCouponChange,
  onApplyCoupon,
  onUseLocation,
}: {
  address: string;
  couponCode: string;
  couponError: string;
  validating: boolean;
  locating: boolean;
  onAddressChange: (a: string) => void;
  onCouponChange: (c: string) => void;
  onApplyCoupon: () => void;
  onUseLocation: () => void;
}) {
  return (
    <div data-ocid="booking.step.address">
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Where should we come?
      </h2>
      <p className="text-muted-foreground mb-6">
        Enter your address for doorstep service
      </p>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="address-input"
            className="text-sm font-medium text-foreground flex items-center gap-2 mb-2"
          >
            <MapPin className="h-4 w-4 text-[#00D9FF]" />
            Full Address
          </label>
          <Textarea
            id="address-input"
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            placeholder="House no, street, locality, city..."
            className="glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground min-h-[100px]"
            data-ocid="booking.address.input"
          />
        </div>

        <Button
          variant="outline"
          onClick={onUseLocation}
          disabled={locating}
          className="border-white/10 text-foreground hover:bg-white/10"
          data-ocid="booking.use_location.button"
        >
          {locating ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Navigation className="h-4 w-4 mr-2" />
          )}
          Use My Location
        </Button>

        <div className="glass-card rounded-lg p-4 border-l-2 border-l-[#00D9FF]">
          <p className="text-sm text-muted-foreground">
            We currently serve{" "}
            <span className="text-[#00D9FF] font-medium">Chandigarh</span>,{" "}
            <span className="text-[#00D9FF] font-medium">Mohali</span> &{" "}
            <span className="text-[#00D9FF] font-medium">Panchkula</span>
          </p>
        </div>

        <div>
          <label
            htmlFor="coupon-input"
            className="text-sm font-medium text-foreground flex items-center gap-2 mb-2"
          >
            <Tag className="h-4 w-4 text-[#00D9FF]" />
            Coupon Code
          </label>
          <div className="flex gap-2">
            <Input
              id="coupon-input"
              value={couponCode}
              onChange={(e) => onCouponChange(e.target.value)}
              placeholder="Enter coupon code"
              className="glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground"
              data-ocid="booking.coupon.input"
            />
            <Button
              variant="outline"
              onClick={onApplyCoupon}
              disabled={validating || !couponCode.trim()}
              className="border-white/10 text-foreground hover:bg-white/10 shrink-0"
              data-ocid="booking.apply_coupon.button"
            >
              {validating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Apply"
              )}
            </Button>
          </div>
          {couponError && (
            <p
              className="text-xs text-destructive mt-1"
              data-ocid="booking.coupon.error"
            >
              {couponError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 5 — Summary                                                   */
/* ------------------------------------------------------------------ */

function StepSummary({
  state,
  subtotal,
  discountAmount,
  total,
  onWhatsappChange,
  confirming,
}: {
  state: BookingState;
  subtotal: number;
  discountAmount: number;
  total: number;
  onWhatsappChange: (w: string) => void;
  confirming: boolean;
}) {
  return (
    <div data-ocid="booking.step.summary">
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Review your booking
      </h2>
      <p className="text-muted-foreground mb-6">
        Double-check everything before confirming
      </p>

      <div className="glass-card rounded-xl p-5 space-y-4 mb-6">
        <SummaryRow
          label="Vehicle"
          value={
            state.vehicleType ? VEHICLE_TYPE_LABELS[state.vehicleType] : "—"
          }
        />
        <SummaryRow
          label="Package"
          value={state.package ? SERVICE_PACKAGE_LABELS[state.package] : "—"}
        />
        <SummaryRow
          label="Date & Time"
          value={
            state.date && state.time
              ? `${formatDateLabel(state.date)}, ${state.time}`
              : "—"
          }
        />
        <SummaryRow label="Address" value={state.address || "—"} />
        <div className="border-t border-white/10 pt-4 space-y-2">
          <SummaryRow
            label="Subtotal"
            value={formatPrice(subtotal)}
            valueClass="text-foreground"
          />
          {state.discountPercent > 0 && (
            <SummaryRow
              label={`Discount (${state.discountPercent}%)`}
              value={`-${formatPrice(discountAmount)}`}
              valueClass="text-[#00D9FF]"
            />
          )}
          <SummaryRow
            label="Total"
            value={formatPrice(total)}
            valueClass="neon-text text-lg"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="whatsapp-input"
          className="text-sm font-medium text-foreground flex items-center gap-2 mb-2"
        >
          <Phone className="h-4 w-4 text-[#00D9FF]" />
          Your WhatsApp number for confirmation
        </label>
        <Input
          id="whatsapp-input"
          value={state.whatsapp}
          onChange={(e) => onWhatsappChange(e.target.value)}
          placeholder="+91 98765 43210"
          className="glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground"
          data-ocid="booking.whatsapp.input"
        />
      </div>

      {confirming && (
        <div
          className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
          data-ocid="booking.confirming.loading_state"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#00D9FF]" />
          Processing your booking...
        </div>
      )}
    </div>
  );
}

function SummaryRow({
  label,
  value,
  valueClass = "text-foreground",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span className={`text-sm font-medium text-right ${valueClass}`}>
        {value}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 6 — Success                                                   */
/* ------------------------------------------------------------------ */

function StepSuccess({
  bookingId,
  state,
  onReset,
}: {
  bookingId: string;
  state: BookingState;
  onReset: () => void;
}) {
  const whatsappLink = `https://wa.me/+918000000000?text=Booking%20Confirmed!%20My%20booking%20ID%20is%20${encodeURIComponent(
    bookingId,
  )}`;

  return (
    <div className="text-center py-8" data-ocid="booking.success.page">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#00D9FF]/10 neon-border mb-6"
      >
        <CheckCircle2 className="h-10 w-10 text-[#00D9FF]" />
      </motion.div>

      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        Booking Confirmed!
      </h2>
      <p className="text-muted-foreground mb-6">
        Your premium foam wash experience is scheduled
      </p>

      <div className="glass-card rounded-xl p-5 mb-6 inline-block w-full max-w-sm">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          Booking ID
        </p>
        <p className="font-mono text-xl font-bold text-[#00D9FF] mb-4">
          {bookingId}
        </p>

        <div className="space-y-2 text-left">
          <SummaryRow
            label="Vehicle"
            value={
              state.vehicleType ? VEHICLE_TYPE_LABELS[state.vehicleType] : "—"
            }
          />
          <SummaryRow
            label="Package"
            value={state.package ? SERVICE_PACKAGE_LABELS[state.package] : "—"}
          />
          <SummaryRow
            label="When"
            value={
              state.date && state.time
                ? `${formatDateLabel(state.date)}, ${state.time}`
                : "—"
            }
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-smooth"
          data-ocid="booking.whatsapp_link.button"
        >
          <Phone className="h-4 w-4" />
          Confirm on WhatsApp
        </a>
        <Link to="/dashboard" data-ocid="booking.go_dashboard.button">
          <Button
            variant="outline"
            className="border-white/10 text-foreground hover:bg-white/10"
          >
            Go to Dashboard
          </Button>
        </Link>
        <Button
          variant="ghost"
          onClick={onReset}
          className="text-muted-foreground hover:text-foreground"
          data-ocid="booking.book_another.button"
        >
          Book Another
        </Button>
      </div>
    </div>
  );
}
