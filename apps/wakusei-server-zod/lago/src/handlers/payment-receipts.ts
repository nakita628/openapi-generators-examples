import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      invoice_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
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
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }) }),
  )
  .output(PaymentReceiptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
