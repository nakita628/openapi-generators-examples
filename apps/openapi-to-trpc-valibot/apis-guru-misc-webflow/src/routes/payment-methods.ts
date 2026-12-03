import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptySchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PostPaymentMethodsSchema,
} from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  getPaymentMethods: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })))
    .output(PaymentMethodsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentMethods: t.procedure
    .input(PostPaymentMethodsSchema)
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPaymentMethods: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ paymentMethodId: v.string() }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ paymentMethodId: v.string() }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ paymentMethodId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentMethodsPaymentMethodId: t.procedure
    .input(
      v.object({
        paymentMethodId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        stripeSetupIntentSecret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
