import Principal "mo:core/Principal";
import Map "mo:core/Map";
import BookingTypes "../types/bookings";
import BookingsLib "../lib/bookings";
import Common "../types/common";

mixin (
  bookings : Map.Map<BookingTypes.BookingId, BookingTypes.Booking>,
  nextBookingId : { var value : Nat },
) {
  public shared ({ caller }) func createBooking(req : BookingTypes.CreateBookingRequest) : async Common.Result<BookingTypes.BookingId, Text> {
    BookingsLib.createBooking(bookings, nextBookingId, caller, req);
  };

  public shared query ({ caller }) func getMyBookings() : async [BookingTypes.Booking] {
    BookingsLib.getMyBookings(bookings, caller);
  };

  public shared ({ caller }) func updateBookingStatus(id : BookingTypes.BookingId, status : BookingTypes.BookingStatus) : async Common.Result<(), Text> {
    ignore caller;
    BookingsLib.updateBookingStatus(bookings, id, status);
  };

  public shared query ({ caller }) func getAllBookings() : async [BookingTypes.Booking] {
    ignore caller;
    BookingsLib.getAllBookings(bookings);
  };
}
