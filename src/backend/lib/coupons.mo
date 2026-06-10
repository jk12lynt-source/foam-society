import Map "mo:core/Map";
// import Result "mo:core/Result"; // Replaced by Common.Result
import Time "mo:core/Time";
import CouponTypes "../types/coupons";
import Iter "mo:core/Iter";
import Common "../types/common";

module {
  public type Coupon = CouponTypes.Coupon;
  public type CreateCouponRequest = CouponTypes.CreateCouponRequest;

  public func createCoupon(
    coupons : Map.Map<Text, Coupon>,
    req : CreateCouponRequest,
  ) : Common.Result<Text, Text> {
    if (req.discountPercent == 0 or req.discountPercent >= 100) {
      return #err("Discount must be between 1 and 99");
    };
    switch (coupons.get(req.code)) {
      case (?_) { #err("Coupon code already exists") };
      case (null) {
        let coupon : Coupon = {
          code = req.code;
          discountPercent = req.discountPercent;
          expiryDate = req.expiryDate;
          usageCount = 0;
          maxUsage = req.maxUsage;
          isActive = true;
        };
        coupons.add(req.code, coupon);
        #ok(req.code);
      };
    };
  };

  public func validateCoupon(
    coupons : Map.Map<Text, Coupon>,
    code : Text,
  ) : Common.Result<Nat, Text> {
    switch (coupons.get(code)) {
      case (?coupon) {
        if (not coupon.isActive) {
          return #err("Coupon is inactive");
        };
        if (coupon.usageCount >= coupon.maxUsage) {
          return #err("Coupon usage limit reached");
        };
        if (Time.now() > coupon.expiryDate) {
          return #err("Coupon has expired");
        };
        #ok(coupon.discountPercent);
      };
      case (null) { #err("Invalid coupon code") };
    };
  };

  public func getAllCoupons(coupons : Map.Map<Text, Coupon>) : [Coupon] {
    coupons.entries().map(func((_, c) : (Text, Coupon)) : Coupon { c }).toArray();
  };

  public func toggleCoupon(
    coupons : Map.Map<Text, Coupon>,
    code : Text,
    active : Bool,
  ) : Common.Result<(), Text> {
    switch (coupons.get(code)) {
      case (?coupon) {
        coupons.add(code, { coupon with isActive = active });
        #ok();
      };
      case (null) { #err("Coupon not found") };
    };
  };
}
