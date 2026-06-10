import Principal "mo:core/Principal";
import Map "mo:core/Map";
import BookingTypes "types/bookings";
import MembershipTypes "types/memberships";
import CustomerTypes "types/customers";
import CouponTypes "types/coupons";
import ReferralTypes "types/referrals";
import BookingsApi "mixins/bookings-api";
import MembershipsApi "mixins/memberships-api";
import CustomersApi "mixins/customers-api";
import CouponsApi "mixins/coupons-api";
import ReferralsApi "mixins/referrals-api";
import AdminApi "mixins/admin-api";

actor {
  let bookings : Map.Map<BookingTypes.BookingId, BookingTypes.Booking>;
  let nextBookingId : { var value : Nat };
  let memberships : Map.Map<Principal, MembershipTypes.Membership>;
  let customers : Map.Map<Principal, CustomerTypes.Customer>;
  let coupons : Map.Map<Text, CouponTypes.Coupon>;
  let referrals : Map.Map<Text, ReferralTypes.Referral>;
  let adminPrincipal : Principal;

  include BookingsApi(bookings, nextBookingId);
  include MembershipsApi(memberships);
  include CustomersApi(customers);
  include CouponsApi(coupons);
  include ReferralsApi(referrals);
  include AdminApi(bookings, customers, adminPrincipal);
};
