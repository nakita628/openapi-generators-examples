import { os } from '@orpc/server'
import * as z from 'zod'
import { CurrencySchema } from '../components'

export const getProductCurrencyListJson = os
  .route({
    method: 'GET',
    path: '/product.currency.list.json',
    tags: ['product'],
    description: 'Get list of currencies',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z.string().default('name,iso3,default,avail').exactOptional(),
      page_cursor: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      default: z.stringbool().exactOptional(),
      avail: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ currency: z.array(CurrencySchema).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
