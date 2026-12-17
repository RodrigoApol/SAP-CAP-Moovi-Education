import "../configs/module-alias";

import { Request, Service } from "@sap/cds";

import { Customers } from "@models/sales";

import { customerController } from "@/factories/controllers/customer";
import { salesOrderHeaderController } from "@/factories/controllers/sales-order-header";
import { salesReportController } from "@/factories/controllers/sales-report";

export default (srv: Service) => {
    srv.before(["WRITE", "DELETE"], "*", (request: Request) => {
        if (!request.user.is("admin")) {
            return request.reject(403, "Sem acesso ao recurso.");
        }
    });

    srv.after("READ", "Customers", (customersListResults: Customers, request) => {
        request.results = customerController.afterRead(customersListResults);
    });

    srv.before("CREATE", "SalesOrderHeaders", async (request: Request) => {
        const response = await salesOrderHeaderController.beforeCreate(request.data);

        if (response.hasError) {
            return request.reject(400, response.errorMessage?.message);
        }
    });

    srv.on("getSalesReportByDays", async (request: Request) => {
        const days = request.data.days;

        return salesReportController.findByDays(days);
    });
};
