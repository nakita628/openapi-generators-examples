import { os } from '@orpc/server'
import * as v from 'valibot'
import { InvoicePaymentDisputeLostObjectSchema } from '../components'

export const postInvoicePaymentDisputeLost = os
  .route({
    method: 'POST',
    path: '/invoice_payment_dispute_lost',
    summary: 'A payment dispute has been lost for an invoice payment',
    description: 'A payment dispute has been lost for an invoice payment',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    v.object({
      webhook_type: v.literal('invoice.payment_dispute_lost'),
      object_type: v.literal('payment_dispute_lost'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
