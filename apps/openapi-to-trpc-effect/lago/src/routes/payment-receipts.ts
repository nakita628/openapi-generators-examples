import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentReceiptSchema, PaymentReceiptsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentReceiptsRouter = t.router({
  getPaymentReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReceiptsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentReceiptsLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReceiptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
