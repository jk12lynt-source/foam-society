import Common "common";
import Bookings "bookings";
import Customers "customers";

module {
  public type RevenueStats = {
    totalRevenue : Nat;
    bookingsThisMonth : Nat;
    averageOrderValue : Nat;
    activeMemberships : Nat;
  };

  public type AdminPrincipal = Common.UserId;
}
