import { os } from '@orpc/server'
import { type } from 'arktype'
import { TradingCardSetBaseResponseSchema, TradingCardSetFullResponseSchema } from '../components'

export const getTradingCardSet = os
  .route({
    method: 'GET',
    path: '/tradingCardSet',
    tags: ['TradingCardSet'],
    description: 'Retrival of a single trading card set',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(TradingCardSetFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTradingCardSetSearch = os
  .route({
    method: 'GET',
    path: '/tradingCardSet/search',
    tags: ['TradingCardSet'],
    description: 'Pagination over trading card sets',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(TradingCardSetBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTradingCardSetSearch = os
  .route({
    method: 'POST',
    path: '/tradingCardSet/search',
    tags: ['TradingCardSet'],
    description: 'Searching trading card sets',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(TradingCardSetBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
