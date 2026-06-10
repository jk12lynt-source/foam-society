import Principal "mo:core/Principal";
import Map "mo:core/Map";
import AdminTypes "../types/admin";
import BookingTypes "../types/bookings";
import CustomerTypes "../types/customers";
import AdminLib "../lib/admin";

mixin (
  bookings : Map.Map<BookingTypes.BookingId, BookingTypes.Booking>,
  customers : Map.Map<Principal, CustomerTypes.Customer>,
  adminPrincipal : Principal,
) {
  public shared query ({ caller }) func getRevenueStats() : async AdminTypes.RevenueStats {
    ignore caller;
    AdminLib.getRevenueStats(bookings, customers);
  };

  public shared query ({ caller }) func isAdmin() : async Bool {
    AdminLib.isAdmin(adminPrincipal, caller);
  };
}
