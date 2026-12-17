using {sales as db} from '../../db/schema';

namespace types.SalesReportByDays;

type Params {
    days : Integer
}

type Response {
    salesOrderId          : db.SalesOrderHeaders:ID;
    salesOrderTotalAmount : db.SalesOrderHeaders:totalAmount;
    customerId            : db.Customers:ID;
    customerFullName      : String
}
