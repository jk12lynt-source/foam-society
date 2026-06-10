import Principal "mo:core/Principal";
import Map "mo:core/Map";
import CouponTypes "../types/coupons";
import CouponsLib "../lib/coupons";
import Common "../types/common";

mixin (
  coupons : Map.Map<Text, CouponTypes.Coupon>,
) {
  public shared ({ caller }) func createCoupon(req : CouponTypes.CreateCouponRequest) : async Common.Result<Text, Text> {
    ignore caller;
    CouponsLib.createCoupon(coupons, req);
  };

  public shared query func validateCoupon(code : Text) : async Common.Result<Nat, Text> {
    CouponsLib.validateCoupon(coupons, code);
  };

  public shared query ({ caller }) func getAllCoupons() : async [CouponTypes.Coupon] {
    ignore caller;
    CouponsLib.getAllCoupons(coupons);
  };

  public shared ({ caller }) func toggleCoupon(code : Text, active : Bool) : async Common.Result<(), Text> {
    ignore caller;
    CouponsLib.toggleCoupon(coupons, code, active);
  };
}
