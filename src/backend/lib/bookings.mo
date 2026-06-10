import Map "mo:core/Map";
import Principal "mo:core/Principal";

import Time "mo:core/Time";
import BookingTypes "../types/bookings";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Common "../types/common";

module {
  public type Booking = BookingTypes.Booking;
  public type CreateBookingRequest = BookingTypes.CreateBookingRequest;
  public type BookingId = BookingTypes.BookingId;
  public type BookingStatus = BookingTypes.BookingStatus;

  public func createBooking(
    bookings : Map.Map<BookingId, Booking>,
    nextBookingId : { var value : Nat },
    caller : Principal,
    req : CreateBookingRequest,
  ) : Common.Result<BookingId, Text> {
    let basePrice = switch (req.package_) {
      case (#FoamFunBasic) { 499 };
      case (#FoamFunPremium) { 799 };
      case (#FoamFunPro) { 1199 };
      case (#MonthlyMembership) { 2999 };
    };
    let id = nextBookingId.value;
    nextBookingId.value += 1;
    let booking : Booking = {
      id;
      customerId = caller;
      vehicleType = req.vehicleType;
      package_ = req.package_;
      slot = req.slot;
      address = req.address;
      status = #Pending;
      createdAt = Time.now();
      totalAmount = basePrice;
      couponCode = req.couponCode;
    };
    bookings.add(id, booking);
    #ok(id);
  };

  public func getMyBookings(
    bookings : Map.Map<BookingId, Booking>,
    caller : Principal,
  ) : [Booking] {
    let filteredIter = bookings.entries().filter(func((_, b) : (BookingId, Booking)) : Bool { Principal.equal(b.customerId, caller) });
    let arr = filteredIter.map(func((_, b) : (BookingId, Booking)) : Booking { b }).toArray();
    let sorted = arr.sort(func(a : Booking, b : Booking) : Order.Order {
      if (b.createdAt > a.createdAt) #less
      else if (b.createdAt < a.createdAt) #greater
      else #equal
    });
    sorted
  };

  public func updateBookingStatus(
    bookings : Map.Map<BookingId, Booking>,
    id : BookingId,
    status : BookingStatus,
  ) : Common.Result<(), Text> {
    switch (bookings.get(id)) {
      case (?existing) {
        bookings.add(id, { existing with status });
        #ok();
      };
      case (null) { #err("Booking not found") };
    };
  };

  public func getAllBookings(bookings : Map.Map<BookingId, Booking>) : [Booking] {
    let arr = bookings.entries().map(func((_, b) : (BookingId, Booking)) : Booking { b }).toArray();
    let sorted = arr.sort(func(a : Booking, b : Booking) : Order.Order {
      if (b.createdAt > a.createdAt) #less
      else if (b.createdAt < a.createdAt) #greater
      else #equal
    });
    sorted
  };
}
