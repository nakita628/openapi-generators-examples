import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentReceiptSchema, PaymentReceiptsPaginatedSchema } from '../components'

export const getPaymentReceipts = os
  .route({
    method: 'GET',
    path: '/payment_receipts',
    tags: ['payment_receipts'],
    summary: 'List all payment receipts',
    description:
      'This endpoint is used to list all existing payment receipts. Payment receipts are ordered by creation date, from the most recent to the oldest.',
    successDescription: 'Payment receipts',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'invoice_id?': type('string.uuid'),
    }),
  )
  .output(PaymentReceiptsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentReceiptsLagoId = os
  .route({
    method: 'GET',
    path: '/payment_receipts/{lago_id}',
    tags: ['payment_receipts'],
    summary: 'Retrieve a payment receipt',
    description: 'This endpoint retrieves a specific payment receipt.',
    successDescription: 'Payment receipt',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(PaymentReceiptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
