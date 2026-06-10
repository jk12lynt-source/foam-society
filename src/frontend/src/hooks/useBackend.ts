import { createActor } from "@/backend";
import type { BookingId } from "@/backend";
import type {
  Booking,
  BookingStatus,
  Coupon,
  CreateBookingRequest,
  CreateCouponRequest,
  Customer,
  Membership,
  RevenueStats,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Queries

export function useMyBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Booking[]>({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyMembership() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Membership | null>({
    queryKey: ["myMembership"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyMembership();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyReferralCode() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["myReferralCode"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getMyReferralCode();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Booking[]>({
    queryKey: ["allBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllCustomers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Customer[]>({
    queryKey: ["allCustomers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCustomers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRevenueStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RevenueStats>({
    queryKey: ["revenueStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getRevenueStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllCoupons() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Coupon[]>({
    queryKey: ["allCoupons"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCoupons();
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutations

export function useCreateBooking() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateBookingRequest) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.createBooking(req);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
    },
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: BookingId; status: BookingStatus }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.updateBookingStatus(id, status);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
    },
  });
}

export function useCreateCoupon() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateCouponRequest) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.createCoupon(req);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allCoupons"] });
    },
  });
}

export function useToggleCoupon() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ code, active }: { code: string; active: boolean }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.toggleCoupon(code, active);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allCoupons"] });
    },
  });
}

export function useValidateCoupon() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.validateCoupon(code);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
  });
}

export function useRegisterCustomer() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      email,
    }: { name: string; phone: string; email: string }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.registerCustomer(name, phone, email);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allCustomers"] });
    },
  });
}

export function useApplyReferralCode() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.applyReferralCode(code);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myMembership"] });
    },
  });
}
