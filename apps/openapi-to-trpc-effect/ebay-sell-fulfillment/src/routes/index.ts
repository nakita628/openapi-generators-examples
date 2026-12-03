import { initTRPC } from '@trpc/server'
import { orderRouter } from './order'
import { paymentDisputeRouter } from './payment-dispute'
import { paymentDisputeSummaryRouter } from './payment-dispute-summary'

const t = initTRPC.create()

export const appRouter = t.router({
  order: orderRouter,
  paymentDispute: paymentDisputeRouter,
  paymentDisputeSummary: paymentDisputeSummaryRouter,
})
