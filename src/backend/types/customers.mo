import Common "common";
import Memberships "memberships";

module {
  public type Customer = {
    id : Common.UserId;
    name : Text;
    phone : Text;
    email : Text;
    createdAt : Common.Timestamp;
    totalBookings : Nat;
    membership : ?Memberships.MembershipPlan;
  };
}
