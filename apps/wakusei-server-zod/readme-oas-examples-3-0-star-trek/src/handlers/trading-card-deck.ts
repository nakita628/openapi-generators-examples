import { os } from '@orpc/server'
import * as z from 'zod'
import { TradingCardDeckBaseResponseSchema, TradingCardDeckFullResponseSchema } from '../components'

export const getTradingCardDeck = os
  .route({
    method: 'GET',
    path: '/tradingCardDeck',
    tags: ['TradingCardDeck'],
    description: 'Retrival of a single trading card deck',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(TradingCardDeckBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
