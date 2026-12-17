import { Response as SalesReportResponse } from "@models/types/SalesReportByDays";

export interface SalesReportController {
    findByDays(days: number): Promise<SalesReportResponse[]>;
}
