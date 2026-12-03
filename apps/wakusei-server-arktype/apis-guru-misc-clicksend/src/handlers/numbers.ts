import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ dedicated_number: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersSearchCountrySearch1SearchType2 = os
  .route({
    method: 'GET',
    path: '/numbers/search/{country}?{search}=1&{search_type}=2',
    tags: ['Numbers'],
    summary: 'Search Dedicated Numbers by Country',
  })
  .input(
    type({
      country: type('string'),
      search: type('string'),
      search_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
