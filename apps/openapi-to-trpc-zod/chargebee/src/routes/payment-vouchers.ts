import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentVoucherSchema } from '../components'

const t = initTRPC.create()

export const paymentVouchersRouter = t.router({
  getPaymentVouchersPaymentVoucherId: t.procedure
    .input(z.object({ 'payment-voucher-id': z.string() }))
    .output(
      z
        .object({
          payment_voucher: PaymentVoucherSchema.meta({
            description: 'Resource object representing payment_voucher\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentVouchers: t.procedure
    .output(
      z
        .object({
          payment_voucher: PaymentVoucherSchema.meta({
            description: 'Resource object representing payment_voucher\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
