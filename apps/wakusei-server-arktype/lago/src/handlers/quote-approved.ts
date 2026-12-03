import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuoteWithVersionObjectSchema } from '../components'

export const postQuoteApproved = os
  .route({
    method: 'POST',
    path: '/quote_approved',
    summary: 'A quote has been approved',
    description:
      'A version of a quote has been approved. An order form is generated from it in the same transaction, so an `order_form.created` event follows.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'quote.approved'",
      object_type: "'quote'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      quote: QuoteWithVersionObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
