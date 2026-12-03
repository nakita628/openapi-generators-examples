import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DisputeSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentDisputeSummaryRouter = t.router({
  getPaymentDisputeSummary: t.procedure
    .input(
      v.partial(
        v.object({
          order_id: v.string(),
          buyer_username: v.string(),
          open_date_from: v.string(),
          open_date_to: v.string(),
          payment_dispute_status: v.string(),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    )
    .output(DisputeSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
