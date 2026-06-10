import Common "common";

module {
  public type MembershipPlan = {
    #Basic;
    #Premium;
    #Pro;
  };

  public type Membership = {
    customerId : Common.UserId;
    plan : MembershipPlan;
    startDate : Common.Timestamp;
    renewalDate : Common.Timestamp;
    remainingWashes : Nat;
    rewardPoints : Nat;
  };
}
