import Common "common";

module {
  public type Coupon = {
    code : Text;
    discountPercent : Nat;
    expiryDate : Common.Timestamp;
    usageCount : Nat;
    maxUsage : Nat;
    isActive : Bool;
  };

  public type CreateCouponRequest = {
    code : Text;
    discountPercent : Nat;
    expiryDate : Common.Timestamp;
    maxUsage : Nat;
  };
}
