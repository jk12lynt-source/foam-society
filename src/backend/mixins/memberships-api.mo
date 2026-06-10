import Principal "mo:core/Principal";
import Map "mo:core/Map";
import MembershipTypes "../types/memberships";
import MembershipsLib "../lib/memberships";

mixin (
  memberships : Map.Map<Principal, MembershipTypes.Membership>,
) {
  public shared query ({ caller }) func getMyMembership() : async ?MembershipTypes.Membership {
    MembershipsLib.getMyMembership(memberships, caller);
  };
}
