using {sales as db} from '../../db/schema';
using {types.SalesReportByDays} from '../types/sales-report-by-days';

service MainService {
    entity SalesOrderHeaders  as projection on db.SalesOrderHeaders;
    entity Customers          as projection on db.Customers;
    entity Products           as projection on db.Products;
    entity SalesOrderStatuses as projection on db.SalesOrderStatuses;

    @(requires: 'admin')
    entity Logs               as projection on db.SalesOrderLogs;
}

// Functions
extend service MainService with {
    function getSalesReportByDays(days: SalesReportByDays.Params:days) returns array of SalesReportByDays.Response
}
