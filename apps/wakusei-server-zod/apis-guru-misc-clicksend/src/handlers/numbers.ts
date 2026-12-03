import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ dedicated_number: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersSearchCountrySearch1SearchType2 = os
  .route({
    method: 'GET',
    path: '/numbers/search/{country}?{search}=1&{search_type}=2',
    tags: ['Numbers'],
    summary: 'Search Dedicated Numbers by Country',
  })
  .input(
    z.object({
      country: z.string(),
      search: z.string(),
      search_type: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
