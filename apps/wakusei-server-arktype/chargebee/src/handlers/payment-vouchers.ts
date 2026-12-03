import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentVoucherSchema } from '../components'

export const getPaymentVouchersPaymentVoucherId = os
  .route({
    method: 'GET',
    path: '/payment_vouchers/{payment-voucher-id}',
    tags: ['payment_vouchers'],
    summary: 'Retrieve voucher data',
    description: 'Retrieves a voucher using the unique `payment_voucher_id`\n.\n',
  })
  .input(type({ 'payment-voucher-id': type('string') }))
  .output(
    type({
      payment_voucher: PaymentVoucherSchema.describe(
        'Resource object representing payment_voucher\n',
      ),
    }),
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
    type({
      payment_voucher: PaymentVoucherSchema.describe(
        'Resource object representing payment_voucher\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
