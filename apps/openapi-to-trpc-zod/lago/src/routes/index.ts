import { initTRPC } from '@trpc/server'
import { billingEntitiesRouter } from './billing-entities'
import { activityLogsRouter } from './activity-logs'
import { addOnsRouter } from './add-ons'
import { apiLogsRouter } from './api-logs'
import { analyticsRouter } from './analytics'
import { appliedCouponsRouter } from './applied-coupons'
import { billableMetricsRouter } from './billable-metrics'
import { featuresRouter } from './features'
import { couponsRouter } from './coupons'
import { creditNotesRouter } from './credit-notes'
import { customersRouter } from './customers'
import { eventsRouter } from './events'
import { feesRouter } from './fees'
import { invoicesRouter } from './invoices'
import { orderFormsRouter } from './order-forms'
import { ordersRouter } from './orders'
import { organizationsRouter } from './organizations'
import { paymentReceiptsRouter } from './payment-receipts'
import { paymentRequestsRouter } from './payment-requests'
import { paymentsRouter } from './payments'
import { plansRouter } from './plans'
import { quotesRouter } from './quotes'
import { quoteVersionsRouter } from './quote-versions'
import { subscriptionsRouter } from './subscriptions'
import { taxesRouter } from './taxes'
import { usageAttributionTypesRouter } from './usage-attribution-types'
import { walletsRouter } from './wallets'
import { walletTransactionsRouter } from './wallet-transactions'
import { webhooksRouter } from './webhooks'
import { webhookEndpointsRouter } from './webhook-endpoints'

const t = initTRPC.create()

export const appRouter = t.router({
  billingEntities: billingEntitiesRouter,
  activityLogs: activityLogsRouter,
  addOns: addOnsRouter,
  apiLogs: apiLogsRouter,
  analytics: analyticsRouter,
  appliedCoupons: appliedCouponsRouter,
  billableMetrics: billableMetricsRouter,
  features: featuresRouter,
  coupons: couponsRouter,
  creditNotes: creditNotesRouter,
  customers: customersRouter,
  events: eventsRouter,
  fees: feesRouter,
  invoices: invoicesRouter,
  orderForms: orderFormsRouter,
  orders: ordersRouter,
  organizations: organizationsRouter,
  paymentReceipts: paymentReceiptsRouter,
  paymentRequests: paymentRequestsRouter,
  payments: paymentsRouter,
  plans: plansRouter,
  quotes: quotesRouter,
  quoteVersions: quoteVersionsRouter,
  subscriptions: subscriptionsRouter,
  taxes: taxesRouter,
  usageAttributionTypes: usageAttributionTypesRouter,
  wallets: walletsRouter,
  walletTransactions: walletTransactionsRouter,
  webhooks: webhooksRouter,
  webhookEndpoints: webhookEndpointsRouter,
})
