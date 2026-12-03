import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisputeSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentDisputeSummaryRouter = t.router({
  getPaymentDisputeSummary: t.procedure
    .input(
      z.object({
        order_id: z.string().exactOptional(),
        buyer_username: z.string().exactOptional(),
        open_date_from: z.string().exactOptional(),
        open_date_to: z.string().exactOptional(),
        payment_dispute_status: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(DisputeSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
