import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductCurrencyAddJson = os
  .route({
    method: 'POST',
    path: '/product.currency.add.json',
    tags: ['product'],
    description: 'Add currency and/or set default in store',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      iso3: z.string(),
      rate: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      name: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
      symbol_left: z.string().exactOptional(),
      symbol_right: z.string().exactOptional(),
      default: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ currency_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
