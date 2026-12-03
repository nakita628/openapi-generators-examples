import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentVoucherSchema } from '../components'

export const getPaymentVouchersPaymentVoucherId = os
  .route({
    method: 'GET',
    path: '/payment_vouchers/{payment-voucher-id}',
    tags: ['payment_vouchers'],
    summary: 'Retrieve voucher data',
    description: 'Retrieves a voucher using the unique `payment_voucher_id`\n.\n',
  })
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
    z
      .object({
        payment_voucher: PaymentVoucherSchema.meta({
          description: 'Resource object representing payment_voucher\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
