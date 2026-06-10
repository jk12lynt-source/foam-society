import Map "mo:core/Map";
import Principal "mo:core/Principal";
import MembershipTypes "../types/memberships";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  public type Membership = MembershipTypes.Membership;
  public type MembershipPlan = MembershipTypes.MembershipPlan;

  public func getMyMembership(
    memberships : Map.Map<Principal, Membership>,
    caller : Principal,
  ) : ?Membership {
    memberships.get(caller);
  };
}
