import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('quote.created'),
      object_type: z.literal('quote'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      quote: QuoteWithVersionObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
