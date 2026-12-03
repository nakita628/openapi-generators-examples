import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      terms: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
    v.object({
      term: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
      ),
    }),
  )
  .output(TermsSuggestedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
