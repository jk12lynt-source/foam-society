import Principal "mo:core/Principal";
import Map "mo:core/Map";
import CustomerTypes "../types/customers";
import CustomersLib "../lib/customers";
import Common "../types/common";

mixin (
  customers : Map.Map<Principal, CustomerTypes.Customer>,
) {
  public shared ({ caller }) func registerCustomer(name : Text, phone : Text, email : Text) : async Common.Result<(), Text> {
    CustomersLib.registerCustomer(customers, caller, name, phone, email);
  };

  public shared query ({ caller }) func getAllCustomers() : async [CustomerTypes.Customer] {
    ignore caller;
    CustomersLib.getAllCustomers(customers);
  };
}
