import { os } from '@orpc/server'
import * as v from 'valibot'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

export const getMagazines = os
  .route({
    method: 'GET',
    path: '/magazines',
    tags: ['magazines'],
    successDescription: 'Returns magazines collection',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
      order_by: v.optional(MagazinesQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
    }),
  )
  .output(MagazinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
