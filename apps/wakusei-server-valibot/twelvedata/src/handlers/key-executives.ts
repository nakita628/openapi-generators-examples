import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetKeyExecutives200ResponseSchema } from '../components'

export const getKeyExecutives = os
  .route({
    method: 'GET',
    path: '/key_executives',
    tags: ['fundamentals'],
    summary: 'Key executives',
    description:
      "The key executives endpoint provides detailed information about a company's key executives identified by a specific stock symbol. It returns data such as names, titles, and roles of the executives, which can be useful for understanding the leadership structure of the company.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(GetKeyExecutives200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
