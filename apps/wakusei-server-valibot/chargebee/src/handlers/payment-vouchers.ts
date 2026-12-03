import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentVoucherSchema } from '../components'

export const getPaymentVouchersPaymentVoucherId = os
  .route({
    method: 'GET',
    path: '/payment_vouchers/{payment-voucher-id}',
    tags: ['payment_vouchers'],
    summary: 'Retrieve voucher data',
    description: 'Retrieves a voucher using the unique `payment_voucher_id`\n.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentVouchers = os
  .route({
    method: 'POST',
    path: '/payment_vouchers',
    tags: ['payment_vouchers'],
    summary: 'Create a voucher for the customer to initiate payment',
    description:
      'Creates a voucher type payment source. If you create this voucher type payment source using customer details, like tax ID, you can then generate a voucher with that payment source.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
