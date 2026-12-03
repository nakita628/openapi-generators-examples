import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentVoucherSchema } from '../components'

const t = initTRPC.create()

export const paymentVouchersRouter = t.router({
  getPaymentVouchersPaymentVoucherId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-voucher-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_voucher: PaymentVoucherSchema.annotate({
            description: 'Resource object representing payment_voucher\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentVouchers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_voucher: PaymentVoucherSchema.annotate({
            description: 'Resource object representing payment_voucher\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
