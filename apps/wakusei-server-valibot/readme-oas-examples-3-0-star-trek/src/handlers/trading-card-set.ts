import { os } from '@orpc/server'
import * as v from 'valibot'
import { TradingCardSetBaseResponseSchema, TradingCardSetFullResponseSchema } from '../components'

export const getTradingCardSet = os
  .route({
    method: 'GET',
    path: '/tradingCardSet',
    tags: ['TradingCardSet'],
    description: 'Retrival of a single trading card set',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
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
  .output(TradingCardSetBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
