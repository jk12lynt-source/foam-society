import type {
  Booking,
  Coupon,
  CreateBookingRequest,
  CreateCouponRequest,
  Customer,
  Membership,
  RevenueStats,
} from "@/backend";

export type {
  Booking,
  Coupon,
  CreateBookingRequest,
  CreateCouponRequest,
  Customer,
  Membership,
  RevenueStats,
};

// Import enums as both types and values
import {
  BookingStatus,
  MembershipPlan,
  ServicePackage,
  VehicleType,
} from "@/backend";

export { BookingStatus, MembershipPlan, ServicePackage, VehicleType };

export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  Sedan: "Sedan",
  SUV: "SUV",
  Hatchback: "Hatchback",
  Truck: "Truck",
};

export const VEHICLE_TYPE_ICONS: Record<VehicleType, string> = {
  Sedan: "🚗",
  SUV: "🚙",
  Hatchback: "🚘",
  Truck: "🚚",
};

export const SERVICE_PACKAGE_LABELS: Record<ServicePackage, string> = {
  FoamFunBasic: "Foam Fun Basic",
  FoamFunPremium: "Foam Fun Premium",
  FoamFunPro: "Foam Fun Pro",
  MonthlyMembership: "Monthly Membership",
};

export const SERVICE_PACKAGE_DESCRIPTIONS: Record<ServicePackage, string> = {
  FoamFunBasic:
    "Essential exterior foam wash with hand dry. Perfect for regular maintenance.",
  FoamFunPremium:
    "Complete exterior & interior foam treatment with tire dressing and glass polish.",
  FoamFunPro:
    "Full detailing with clay bar, wax sealant, and premium interior sanitization.",
  MonthlyMembership:
    "Unlimited washes every month with priority booking and exclusive perks.",
};

export const SERVICE_PRICES: Record<ServicePackage, number> = {
  FoamFunBasic: 499,
  FoamFunPremium: 799,
  FoamFunPro: 1199,
  MonthlyMembership: 2999,
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  Pending: "Pending",
  Confirmed: "Confirmed",
  InProgress: "In Progress",
  Completed: "Completed",
  Cancelled: "Cancelled",
};

export const MEMBERSHIP_PLAN_LABELS: Record<MembershipPlan, string> = {
  Basic: "Basic",
  Premium: "Premium",
  Pro: "Pro",
};

export const MEMBERSHIP_PLAN_PRICES: Record<MembershipPlan, number> = {
  Basic: 999,
  Premium: 1999,
  Pro: 3499,
};

export interface BookingFormData {
  vehicleType: VehicleType;
  package: ServicePackage;
  date: string;
  time: string;
  address: string;
  couponCode?: string;
}

export interface DashboardStats {
  totalBookings: number;
  upcomingBookings: number;
  rewardPoints: number;
  membershipPlan?: MembershipPlan;
}
