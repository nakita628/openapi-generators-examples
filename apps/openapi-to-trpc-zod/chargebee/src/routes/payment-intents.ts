import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentIntentSchema } from '../components'

const t = initTRPC.create()

export const paymentIntentsRouter = t.router({
  getPaymentIntentsPaymentIntentId: t.procedure
    .input(z.object({ 'payment-intent-id': z.string() }))
    .output(
      z
        .object({
          payment_intent: PaymentIntentSchema.meta({
            description: 'Resource object representing payment_intent\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntentsPaymentIntentId: t.procedure
    .input(z.object({ 'payment-intent-id': z.string() }))
    .output(
      z
        .object({
          payment_intent: PaymentIntentSchema.meta({
            description: 'Resource object representing payment_intent\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntents: t.procedure
    .output(
      z
        .object({
          payment_intent: PaymentIntentSchema.meta({
            description: 'Resource object representing payment_intent\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
