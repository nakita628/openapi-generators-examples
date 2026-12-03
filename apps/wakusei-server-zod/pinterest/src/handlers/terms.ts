import { os } from '@orpc/server'
import * as z from 'zod'
import { RelatedTermsSchema, TermsSuggestedResponseSchema } from '../components'

export const getTermsRelated = os
  .route({
    method: 'GET',
    path: '/terms/related',
    tags: ['terms'],
    summary: 'List related terms',
    description:
      "Get a list of terms logically related to each input term.\n\nExample: the term 'workout' would list related terms like 'one song workout', 'yoga workout', 'workout motivation', etc.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      terms: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(RelatedTermsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTermsSuggested = os
  .route({
    method: 'GET',
    path: '/terms/suggested',
    tags: ['terms'],
    summary: 'List suggested terms',
    description:
      "Get popular search terms that begin with your input term.\n\nExample: 'sport' would return popular terms like 'sports bar' and 'sportswear', but not 'motor sports' since the phrase does not begin with the given term.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      term: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
        )
        .default(4)
        .exactOptional(),
    }),
  )
  .output(TermsSuggestedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
