import { os } from '@orpc/server'
import * as z from 'zod'
import { TradingCardSetBaseResponseSchema, TradingCardSetFullResponseSchema } from '../components'

export const getTradingCardSet = os
  .route({
    method: 'GET',
    path: '/tradingCardSet',
    tags: ['TradingCardSet'],
    description: 'Retrival of a single trading card set',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
  .output(TradingCardSetBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
