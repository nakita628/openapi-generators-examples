import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentLinkRequestSchema, PaymentLinkResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentLinksRouter = t.router({
  postPaymentLinks: t.procedure
    .input(PaymentLinkRequestSchema)
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentLinksLinkId: t.procedure
    .input(z.object({ linkId: z.string() }))
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentLinksLinkId: t.procedure
    .input(
      z.object({
        linkId: z.string(),
        status: z
          .literal('expired')
          .meta({ description: 'Status of the payment link. Possible values:\n* **expired**' }),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
