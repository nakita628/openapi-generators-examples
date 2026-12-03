import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentIntentSchema } from '../components'

const t = initTRPC.create()

export const paymentIntentsRouter = t.router({
  getPaymentIntentsPaymentIntentId: t.procedure
    .input(v.object({ 'payment-intent-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          payment_intent: v.pipe(
            PaymentIntentSchema,
            v.description('Resource object representing payment_intent\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntentsPaymentIntentId: t.procedure
    .input(v.object({ 'payment-intent-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          payment_intent: v.pipe(
            PaymentIntentSchema,
            v.description('Resource object representing payment_intent\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntents: t.procedure
    .output(
      v.pipe(
        v.object({
          payment_intent: v.pipe(
            PaymentIntentSchema,
            v.description('Resource object representing payment_intent\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
