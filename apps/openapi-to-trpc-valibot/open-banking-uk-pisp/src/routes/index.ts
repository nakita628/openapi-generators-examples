import { initTRPC } from '@trpc/server'
import { domesticPaymentConsentsRouter } from './domestic-payment-consents'
import { domesticPaymentsRouter } from './domestic-payments'
import { domesticScheduledPaymentConsentsRouter } from './domestic-scheduled-payment-consents'
import { domesticScheduledPaymentsRouter } from './domestic-scheduled-payments'
import { domesticStandingOrderConsentsRouter } from './domestic-standing-order-consents'
import { domesticStandingOrdersRouter } from './domestic-standing-orders'
import { filePaymentConsentsRouter } from './file-payment-consents'
import { filePaymentsRouter } from './file-payments'
import { internationalPaymentConsentsRouter } from './international-payment-consents'
import { internationalPaymentsRouter } from './international-payments'
import { internationalScheduledPaymentConsentsRouter } from './international-scheduled-payment-consents'
import { internationalScheduledPaymentsRouter } from './international-scheduled-payments'
import { internationalStandingOrderConsentsRouter } from './international-standing-order-consents'
import { internationalStandingOrdersRouter } from './international-standing-orders'

const t = initTRPC.create()

export const appRouter = t.router({
  domesticPaymentConsents: domesticPaymentConsentsRouter,
  domesticPayments: domesticPaymentsRouter,
  domesticScheduledPaymentConsents: domesticScheduledPaymentConsentsRouter,
  domesticScheduledPayments: domesticScheduledPaymentsRouter,
  domesticStandingOrderConsents: domesticStandingOrderConsentsRouter,
  domesticStandingOrders: domesticStandingOrdersRouter,
  filePaymentConsents: filePaymentConsentsRouter,
  filePayments: filePaymentsRouter,
  internationalPaymentConsents: internationalPaymentConsentsRouter,
  internationalPayments: internationalPaymentsRouter,
  internationalScheduledPaymentConsents: internationalScheduledPaymentConsentsRouter,
  internationalScheduledPayments: internationalScheduledPaymentsRouter,
  internationalStandingOrderConsents: internationalStandingOrderConsentsRouter,
  internationalStandingOrders: internationalStandingOrdersRouter,
})
