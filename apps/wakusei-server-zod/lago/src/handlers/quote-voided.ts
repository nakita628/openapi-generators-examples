import { os } from '@orpc/server'
import * as z from 'zod'
import { QuoteWithVersionObjectSchema } from '../components'

export const postQuoteVoided = os
  .route({
    method: 'POST',
    path: '/quote_voided',
    summary: 'A quote has been voided',
    description:
      'A version of a quote has been voided. It is emitted whichever way the version was voided, so read `version.void_reason` to tell them apart: `manual` for an explicit void, `superseded` when the version was cloned into a new draft, `cascade_of_expired` or `cascade_of_voided` when the order form generated from it expired or was voided.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('quote.voided'),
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
