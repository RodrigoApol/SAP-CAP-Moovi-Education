import { SalesReportController } from "@/controllers/sales-report/interface";
import { SalesReportService } from "@/services/sales-report/interface";

import { Response as SalesReportResponse } from "@models/types/SalesReportByDays";

export class SalesReportControllerImpl implements SalesReportController {
    constructor(private readonly service: SalesReportService) {}

    public async findByDays(days: number): Promise<SalesReportResponse[]> {
        return this.service.findByDays(days);
    }
}
