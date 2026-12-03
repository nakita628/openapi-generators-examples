import { os } from '@orpc/server'
import * as z from 'zod'
import { TradingCardBaseResponseSchema, TradingCardFullResponseSchema } from '../components'

export const getTradingCard = os
  .route({
    method: 'GET',
    path: '/tradingCard',
    tags: ['TradingCard'],
    description: 'Retrival of a single trading card',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
  .output(TradingCardBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
