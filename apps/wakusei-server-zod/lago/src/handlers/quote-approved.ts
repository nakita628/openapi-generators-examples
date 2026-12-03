import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('quote.approved'),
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
