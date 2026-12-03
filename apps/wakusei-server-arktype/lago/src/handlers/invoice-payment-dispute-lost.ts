import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'invoice.payment_dispute_lost'",
      object_type: "'payment_dispute_lost'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
