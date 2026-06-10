import Common "common";

module {
  public type BookingId = Nat;

  public type VehicleType = {
    #Sedan;
    #SUV;
    #Hatchback;
    #Truck;
  };

  public type ServicePackage = {
    #FoamFunBasic;
    #FoamFunPremium;
    #FoamFunPro;
    #MonthlyMembership;
  };

  public type BookingStatus = {
    #Pending;
    #Confirmed;
    #InProgress;
    #Completed;
    #Cancelled;
  };

  public type TimeSlot = {
    date : Text;
    time : Text;
  };

  public type Booking = {
    id : BookingId;
    customerId : Common.UserId;
    vehicleType : VehicleType;
    package_ : ServicePackage;
    slot : TimeSlot;
    address : Text;
    status : BookingStatus;
    createdAt : Common.Timestamp;
    totalAmount : Nat;
    couponCode : ?Text;
  };

  public type CreateBookingRequest = {
    vehicleType : VehicleType;
    package_ : ServicePackage;
    slot : TimeSlot;
    address : Text;
    couponCode : ?Text;
  };
}
