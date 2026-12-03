import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      terms: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      term: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
    }),
  )
  .output(TermsSuggestedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
