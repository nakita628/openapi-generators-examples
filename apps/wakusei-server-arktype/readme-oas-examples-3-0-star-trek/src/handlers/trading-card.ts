import { os } from '@orpc/server'
import { type } from 'arktype'
import { TradingCardBaseResponseSchema, TradingCardFullResponseSchema } from '../components'

export const getTradingCard = os
  .route({
    method: 'GET',
    path: '/tradingCard',
    tags: ['TradingCard'],
    description: 'Retrival of a single trading card',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(TradingCardFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTradingCardSearch = os
  .route({
    method: 'GET',
    path: '/tradingCard/search',
    tags: ['TradingCard'],
    description: 'Pagination over trading cards',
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
  .output(TradingCardBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTradingCardSearch = os
  .route({
    method: 'POST',
    path: '/tradingCard/search',
    tags: ['TradingCard'],
    description: 'Searching trading cards',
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
  .output(TradingCardBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
