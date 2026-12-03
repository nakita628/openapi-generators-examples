import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('quote.voided'),
      object_type: v.literal('quote'),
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
      quote: QuoteWithVersionObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
