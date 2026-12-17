import { Response as SalesReportResponse } from "@models/types/SalesReportByDays";

export interface SalesReportService {
    findByDays(days: number): Promise<SalesReportResponse[]>;
}
