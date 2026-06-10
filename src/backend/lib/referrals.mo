import Map "mo:core/Map";
import Principal "mo:core/Principal";
// import Result "mo:core/Result"; // Replaced by Common.Result
import ReferralTypes "../types/referrals";
import Iter "mo:core/Iter";
import Common "../types/common";
import Text "mo:core/Text";
import Nat32 "mo:core/Nat32";

module {
  public type Referral = ReferralTypes.Referral;

  public func getMyReferralCode(
    referrals : Map.Map<Text, Referral>,
    caller : Principal,
  ) : Text {
    let existing = referrals.entries().find(func((_, r) : (Text, Referral)) : Bool { Principal.equal(r.referrerId, caller) });
    switch (existing) {
      case (?(_, r)) { r.referralCode };
      case (null) {
        let code = caller.hash().toText();
        let referral : Referral = {
          referralCode = code;
          referrerId = caller;
          refereeId = null;
          bonusWashes = 1;
          isRedeemed = false;
        };
        referrals.add(code, referral);
        code;
      };
    };
  };

  public func applyReferralCode(
    referrals : Map.Map<Text, Referral>,
    caller : Principal,
    code : Text,
  ) : Common.Result<(), Text> {
    switch (referrals.get(code)) {
      case (?referral) {
        if (referral.isRedeemed) {
          return #err("Referral code already redeemed");
        };
        if (Principal.equal(referral.referrerId, caller)) {
          return #err("Cannot use your own referral code");
        };
        referrals.add(code, { referral with isRedeemed = true; refereeId = ?caller });
        #ok();
      };
      case (null) { #err("Invalid referral code") };
    };
  };
}
