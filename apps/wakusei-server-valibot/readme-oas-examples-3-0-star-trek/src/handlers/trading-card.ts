import { os } from '@orpc/server'
import * as v from 'valibot'
import { TradingCardBaseResponseSchema, TradingCardFullResponseSchema } from '../components'

export const getTradingCard = os
  .route({
    method: 'GET',
    path: '/tradingCard',
    tags: ['TradingCard'],
    description: 'Retrival of a single trading card',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(TradingCardBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
