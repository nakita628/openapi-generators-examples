import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

export const getOpenaiDetails = os
  .route({
    method: 'GET',
    path: '/openai/details',
    summary: 'Return more details about a list of products.',
  })
  .input(v.object({ ids: v.string() }))
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpenaiSearch = os
  .route({ method: 'GET', path: '/openai/search', summary: 'Search for products' })
  .input(
    v.object({
      query: v.optional(v.string()),
      price_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      price_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      similar_to_id: v.optional(v.string()),
      num_results: v.optional(v.string()),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
