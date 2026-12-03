import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetKeyExecutives200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
