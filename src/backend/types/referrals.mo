import Common "common";

module {
  public type Referral = {
    referralCode : Text;
    referrerId : Common.UserId;
    refereeId : ?Common.UserId;
    bonusWashes : Nat;
    isRedeemed : Bool;
  };
}
