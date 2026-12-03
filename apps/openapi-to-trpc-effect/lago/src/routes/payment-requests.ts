import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PaymentRequestCreateInputSchema,
  PaymentRequestSchema,
  PaymentRequestsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const paymentRequestsRouter = t.router({
  getPaymentRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          payment_status: Schema.optionalKey(
            Schema.Literals(['pending', 'failed', 'succeeded']).annotate({
              jsonSchemaExamples: ['pending'],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRequestsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentRequests: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentRequestCreateInputSchema))
    .output(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentRequestsLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
