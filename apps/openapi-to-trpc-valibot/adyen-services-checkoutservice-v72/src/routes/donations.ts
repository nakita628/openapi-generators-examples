import { initTRPC, TRPCError } from '@trpc/server'
import { DonationPaymentRequestSchema, DonationPaymentResponseSchema } from '../components'

const t = initTRPC.create()

export const donationsRouter = t.router({
  postDonations: t.procedure
    .input(DonationPaymentRequestSchema)
    .output(DonationPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
