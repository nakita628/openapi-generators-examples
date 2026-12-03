import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentVoucherSchema } from '../components'

const t = initTRPC.create()

export const paymentVouchersRouter = t.router({
  getPaymentVouchersPaymentVoucherId: t.procedure
    .input(v.object({ 'payment-voucher-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          payment_voucher: v.pipe(
            PaymentVoucherSchema,
            v.description('Resource object representing payment_voucher\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentVouchers: t.procedure
    .output(
      v.pipe(
        v.object({
          payment_voucher: v.pipe(
            PaymentVoucherSchema,
            v.description('Resource object representing payment_voucher\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
