import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  type VehicleType = { #Sedan; #SUV; #Hatchback; #Truck };
  type Package = { #FoamFunBasic; #FoamFunPremium; #FoamFunPro; #MonthlyMembership };
  type BookingStatus = { #Pending; #Confirmed; #InProgress; #Completed; #Cancelled };
  type Booking = {
    id : Nat;
    customerId : Principal;
    vehicleType : VehicleType;
    package_ : Package;
    slot : { date : Text; time : Text };
    address : Text;
    status : BookingStatus;
    createdAt : Int;
    totalAmount : Nat;
    couponCode : ?Text;
  };
  type MembershipPlan = { #Basic; #Premium; #Pro };
  type Membership = {
    customerId : Principal;
    plan : MembershipPlan;
    startDate : Int;
    renewalDate : Int;
    remainingWashes : Nat;
    rewardPoints : Nat;
  };
  type Customer = {
    id : Principal;
    name : Text;
    phone : Text;
    email : Text;
    createdAt : Int;
    totalBookings : Nat;
    membership : ?MembershipPlan;
  };
  type Coupon = {
    code : Text;
    discountPercent : Nat;
    expiryDate : Int;
    usageCount : Nat;
    maxUsage : Nat;
    isActive : Bool;
  };
  type Referral = {
    referralCode : Text;
    referrerId : Principal;
    refereeId : ?Principal;
    bonusWashes : Nat;
    isRedeemed : Bool;
  };

  type OldActor = {};

  type NewActor = {
    var bookings : Map.Map<Nat, Booking>;
    var nextBookingId : { var value : Nat };
    var memberships : Map.Map<Principal, Membership>;
    var customers : Map.Map<Principal, Customer>;
    var coupons : Map.Map<Text, Coupon>;
    var referrals : Map.Map<Text, Referral>;
    var adminPrincipal : Principal;
  };

  public func migration(_old : OldActor) : NewActor {
    {
      var bookings = Map.empty<Nat, Booking>();
      var nextBookingId = { var value = 0 };
      var memberships = Map.empty<Principal, Membership>();
      var customers = Map.empty<Principal, Customer>();
      var coupons = Map.empty<Text, Coupon>();
      var referrals = Map.empty<Text, Referral>();
      var adminPrincipal = Principal.fromText("aaaaa-aa");
    };
  };
}
