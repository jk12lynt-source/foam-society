import Principal "mo:core/Principal";
import Map "mo:core/Map";
import ReferralTypes "../types/referrals";
import ReferralsLib "../lib/referrals";
import Common "../types/common";

mixin (
  referrals : Map.Map<Text, ReferralTypes.Referral>,
) {
  public shared query ({ caller }) func getMyReferralCode() : async Text {
    ReferralsLib.getMyReferralCode(referrals, caller);
  };

  public shared ({ caller }) func applyReferralCode(code : Text) : async Common.Result<(), Text> {
    ReferralsLib.applyReferralCode(referrals, caller, code);
  };
}
