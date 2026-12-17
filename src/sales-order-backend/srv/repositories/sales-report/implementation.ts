import cds from "@sap/cds";

import { SalesReportModel } from "@/models/sales-report";
import { SalesReportRepository } from "@/repositories/sales-report/interface";

import { Response as SalesReportResponse } from "@models/types/SalesReportByDays";

export class SalesReportRepositoryImpl implements SalesReportRepository {
    public async findByDays(days: number): Promise<SalesReportModel[] | null> {
        const today = new Date().toISOString();
        const subtractedDays = new Date();
        subtractedDays.setDate(subtractedDays.getDate() - days);
        const subtractedDaysISOString = subtractedDays.toISOString();

        const sql = SELECT.from("sales.SalesOrderHeaders")
            .columns(
                "ID as salesOrderId",
                "totalAmount as SalesOrderTotalAmount",
                "customer.ID as customerId",
                // eslint-disable-next-line quotes
                `customer.firstName || ' ' || customer.lastName as customerFullName`
            )
            .where({ createdAt: { between: subtractedDaysISOString, and: today } });

        const salesReportResult = await cds.run(sql);

        if (salesReportResult.length == 0) return null;

        return salesReportResult.map((salesReport: SalesReportResponse) =>
            SalesReportModel.create({
                salesOrderId: salesReport.salesOrderId as string,
                salesOrderTotalAmount: salesReport.salesOrderTotalAmount as number,
                customerId: salesReport.customerId as string,
                customerFullName: salesReport.customerFullName as string
            })
        );
    }
}
