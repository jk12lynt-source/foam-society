import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export interface CreateCouponRequest {
    expiryDate: Timestamp;
    code: string;
    maxUsage: bigint;
    discountPercent: bigint;
}
export type Timestamp = bigint;
export interface TimeSlot {
    date: string;
    time: string;
}
export type Result_2 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface CreateBookingRequest {
    couponCode?: string;
    vehicleType: VehicleType;
    package: ServicePackage;
    slot: TimeSlot;
    address: string;
}
export interface Coupon {
    expiryDate: Timestamp;
    code: string;
    usageCount: bigint;
    maxUsage: bigint;
    discountPercent: bigint;
    isActive: boolean;
}
export interface RevenueStats {
    averageOrderValue: bigint;
    bookingsThisMonth: bigint;
    totalRevenue: bigint;
    activeMemberships: bigint;
}
export type Result_1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface Customer {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    totalBookings: bigint;
    email: string;
    membership?: MembershipPlan;
    phone: string;
}
export type UserId = Principal;
export type Result = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: BookingId;
} | {
    __kind__: "err";
    err: string;
};
export interface Membership {
    remainingWashes: bigint;
    plan: MembershipPlan;
    rewardPoints: bigint;
    customerId: UserId;
    renewalDate: Timestamp;
    startDate: Timestamp;
}
export interface Booking {
    id: BookingId;
    status: BookingStatus;
    couponCode?: string;
    vehicleType: VehicleType;
    package: ServicePackage;
    createdAt: Timestamp;
    slot: TimeSlot;
    totalAmount: bigint;
    address: string;
    customerId: UserId;
}
export enum BookingStatus {
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    InProgress = "InProgress",
    Completed = "Completed",
    Pending = "Pending"
}
export enum MembershipPlan {
    Pro = "Pro",
    Premium = "Premium",
    Basic = "Basic"
}
export enum ServicePackage {
    FoamFunPro = "FoamFunPro",
    FoamFunBasic = "FoamFunBasic",
    MonthlyMembership = "MonthlyMembership",
    FoamFunPremium = "FoamFunPremium"
}
export enum VehicleType {
    SUV = "SUV",
    Sedan = "Sedan",
    Hatchback = "Hatchback",
    Truck = "Truck"
}
export interface backendInterface {
    applyReferralCode(code: string): Promise<Result_1>;
    createBooking(req: CreateBookingRequest): Promise<Result_3>;
    createCoupon(req: CreateCouponRequest): Promise<Result_2>;
    getAllBookings(): Promise<Array<Booking>>;
    getAllCoupons(): Promise<Array<Coupon>>;
    getAllCustomers(): Promise<Array<Customer>>;
    getMyBookings(): Promise<Array<Booking>>;
    getMyMembership(): Promise<Membership | null>;
    getMyReferralCode(): Promise<string>;
    getRevenueStats(): Promise<RevenueStats>;
    isAdmin(): Promise<boolean>;
    registerCustomer(name: string, phone: string, email: string): Promise<Result_1>;
    toggleCoupon(code: string, active: boolean): Promise<Result_1>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<Result_1>;
    validateCoupon(code: string): Promise<Result>;
}
