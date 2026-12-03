import { os } from '@orpc/server'
import { type } from 'arktype'
import { TradingCardDeckBaseResponseSchema, TradingCardDeckFullResponseSchema } from '../components'

export const getTradingCardDeck = os
  .route({
    method: 'GET',
    path: '/tradingCardDeck',
    tags: ['TradingCardDeck'],
    description: 'Retrival of a single trading card deck',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(TradingCardDeckFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTradingCardDeckSearch = os
  .route({
    method: 'GET',
    path: '/tradingCardDeck/search',
    tags: ['TradingCardDeck'],
    description: 'Pagination over trading card decks',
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
  .output(TradingCardDeckBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTradingCardDeckSearch = os
  .route({
    method: 'POST',
    path: '/tradingCardDeck/search',
    tags: ['TradingCardDeck'],
    description: 'Searching trading card decks',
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
  .output(TradingCardDeckBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
