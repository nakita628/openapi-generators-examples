import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ linkId: v.string() }))
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentLinksLinkId: t.procedure
    .input(
      v.object({
        linkId: v.string(),
        status: v.pipe(
          v.literal('expired'),
          v.description('Status of the payment link. Possible values:\n* **expired**'),
        ),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
