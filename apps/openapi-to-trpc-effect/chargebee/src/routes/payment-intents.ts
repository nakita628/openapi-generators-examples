import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentIntentSchema } from '../components'

const t = initTRPC.create()

export const paymentIntentsRouter = t.router({
  getPaymentIntentsPaymentIntentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-intent-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_intent: PaymentIntentSchema.annotate({
            description: 'Resource object representing payment_intent\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntentsPaymentIntentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-intent-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_intent: PaymentIntentSchema.annotate({
            description: 'Resource object representing payment_intent\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentIntents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_intent: PaymentIntentSchema.annotate({
            description: 'Resource object representing payment_intent\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
