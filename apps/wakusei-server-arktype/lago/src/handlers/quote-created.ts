import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuoteWithVersionObjectSchema } from '../components'

export const postQuoteCreated = os
  .route({
    method: 'POST',
    path: '/quote_created',
    summary: 'A new quote has been created',
    description:
      'A new quote has been created. The payload names the initial `draft` version of the quote, numbered 1.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'quote.created'",
      object_type: "'quote'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      quote: QuoteWithVersionObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
