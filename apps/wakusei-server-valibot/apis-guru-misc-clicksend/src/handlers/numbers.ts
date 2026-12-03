import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNumbers = os
  .route({
    method: 'GET',
    path: '/numbers',
    tags: ['Numbers'],
    summary: 'Get all Dedicated Numbers',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumbersBuyDedicatedNumber = os
  .route({
    method: 'POST',
    path: '/numbers/buy/{dedicated_number}',
    tags: ['Numbers'],
    summary: 'Buy dedicated number',
  })
  .input(v.object({ dedicated_number: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersSearchCountrySearch1SearchType2 = os
  .route({
    method: 'GET',
    path: '/numbers/search/{country}?{search}=1&{search_type}=2',
    tags: ['Numbers'],
    summary: 'Search Dedicated Numbers by Country',
  })
  .input(
    v.object({
      country: v.string(),
      search: v.string(),
      search_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
