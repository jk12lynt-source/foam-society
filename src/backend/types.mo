import Common "types/common";
import Bookings "types/bookings";
import Memberships "types/memberships";
import Customers "types/customers";
import Coupons "types/coupons";
import Referrals "types/referrals";
import Admin "types/admin";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type Result<T, E> = Common.Result<T, E>;
}
