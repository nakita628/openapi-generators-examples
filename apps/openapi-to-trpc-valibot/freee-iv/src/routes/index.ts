import { initTRPC } from '@trpc/server'
import { deliverySlipsRouter } from './delivery-slips'
import { invoicesRouter } from './invoices'
import { paymentNoticesRouter } from './payment-notices'
import { purchaseOrdersRouter } from './purchase-orders'
import { quotationsRouter } from './quotations'
import { receiptsRouter } from './receipts'

const t = initTRPC.create()

export const appRouter = t.router({
  deliverySlips: deliverySlipsRouter,
  invoices: invoicesRouter,
  paymentNotices: paymentNoticesRouter,
  purchaseOrders: purchaseOrdersRouter,
  quotations: quotationsRouter,
  receipts: receiptsRouter,
})
