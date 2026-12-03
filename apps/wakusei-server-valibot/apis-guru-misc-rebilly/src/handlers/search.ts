import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Search'],
    summary: 'Search merchant data',
    description:
      "Search merchant's data to return resources such as customers, invoices, orders, transactions.\n",
    successDescription: 'Results keyed by resource.',
  })
  .input(
    v.object({
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(SearchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
