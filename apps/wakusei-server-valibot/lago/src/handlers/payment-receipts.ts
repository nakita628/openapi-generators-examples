import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
    }),
  )
  .output(PaymentReceiptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
