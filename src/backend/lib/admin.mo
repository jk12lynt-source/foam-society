import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AdminTypes "../types/admin";
import BookingTypes "../types/bookings";
import CustomerTypes "../types/customers";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Iter "mo:core/Iter";

module {
  public type RevenueStats = AdminTypes.RevenueStats;
  public type Booking = BookingTypes.Booking;
  public type Customer = CustomerTypes.Customer;

  public func getRevenueStats(
    bookings : Map.Map<Nat, Booking>,
    customers : Map.Map<Principal, Customer>,
  ) : RevenueStats {
    let now = Time.now();
    let startOfMonth = now - (now % (30 * 24 * 60 * 60 * 1_000_000_000));
    let allBookings = bookings.entries().map(func((_, b) : (Nat, Booking)) : Booking { b }).toArray();
    var totalRevenue : Nat = 0;
    var bookingsThisMonthCount : Nat = 0;
    for (b in allBookings.vals()) {
      totalRevenue += b.totalAmount;
      if (b.createdAt >= startOfMonth) { bookingsThisMonthCount += 1 };
    };
    let totalBookingsCount = allBookings.size();
    let averageOrderValue = if (totalBookingsCount == 0) { 0 } else { totalRevenue / totalBookingsCount };
    var activeMemberships : Nat = 0;
    for ((_, c) in customers.entries()) {
      switch (c.membership) { case (?_) { activeMemberships += 1 }; case (null) {} };
    };
    {
      totalRevenue;
      bookingsThisMonth = bookingsThisMonthCount;
      averageOrderValue;
      activeMemberships;
    };
  };

  public func isAdmin(adminPrincipal : Principal, caller : Principal) : Bool {
    Principal.equal(adminPrincipal, caller);
  };
}
