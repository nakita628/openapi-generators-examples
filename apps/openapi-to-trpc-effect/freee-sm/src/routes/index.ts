import { initTRPC } from '@trpc/server'
import { businessesRouter } from './businesses'
import { costBudgetsRouter } from './cost-budgets'
import { masterRouter } from './master'
import { purchaseOrdersRouter } from './purchase-orders'
import { quotationsRouter } from './quotations'
import { salesOrdersRouter } from './sales-orders'
import { deliveriesRouter } from './deliveries'
import { salesRouter } from './sales'
import { periodicSalesRouter } from './periodic-sales'
import { salesSchedulesRouter } from './sales-schedules'
import { otherCostsRouter } from './other-costs'
import { procurementsRouter } from './procurements'
import { advanceReceiptsRouter } from './advance-receipts'

const t = initTRPC.create()

export const appRouter = t.router({
  businesses: businessesRouter,
  costBudgets: costBudgetsRouter,
  master: masterRouter,
  purchaseOrders: purchaseOrdersRouter,
  quotations: quotationsRouter,
  salesOrders: salesOrdersRouter,
  deliveries: deliveriesRouter,
  sales: salesRouter,
  periodicSales: periodicSalesRouter,
  salesSchedules: salesSchedulesRouter,
  otherCosts: otherCostsRouter,
  procurements: procurementsRouter,
  advanceReceipts: advanceReceiptsRouter,
})
