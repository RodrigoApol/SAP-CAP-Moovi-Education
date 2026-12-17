import { SalesReportRepository } from "@/repositories/sales-report/interface";
import { SalesReportService } from "@/services/sales-report/interface";

import { Response as SalesReportResponse } from "@models/types/SalesReportByDays";

export class SalesReportServiceImpl implements SalesReportService {
    constructor(private readonly salesReportRepository: SalesReportRepository) {}

    public async findByDays(days = 1): Promise<SalesReportResponse[]> {
        const salesReportResponse = await this.salesReportRepository.findByDays(days);

        if (!salesReportResponse) {
            return [];
        }

        return salesReportResponse.map((report) => report.toObject());
    }
}
