import Map "mo:core/Map";
import Principal "mo:core/Principal";
// import Result "mo:core/Result"; // Replaced by Common.Result
import Time "mo:core/Time";
import CustomerTypes "../types/customers";
import Iter "mo:core/Iter";
import Common "../types/common";

module {
  public type Customer = CustomerTypes.Customer;

  public func registerCustomer(
    customers : Map.Map<Principal, Customer>,
    caller : Principal,
    name : Text,
    phone : Text,
    email : Text,
  ) : Common.Result<(), Text> {
    switch (customers.get(caller)) {
      case (?_) { #ok() };
      case (null) {
        let customer : Customer = {
          id = caller;
          name;
          phone;
          email;
          createdAt = Time.now();
          totalBookings = 0;
          membership = null;
        };
        customers.add(caller, customer);
        #ok();
      };
    };
  };

  public func getAllCustomers(customers : Map.Map<Principal, Customer>) : [Customer] {
    customers.entries().map(func((_, c) : (Principal, Customer)) : Customer { c }).toArray();
  };
}
