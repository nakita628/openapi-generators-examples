import { os } from '@orpc/server'
import * as z from 'zod'
import { BrandSchema } from '../components'

export const getProductBrandListJson = os
  .route({
    method: 'GET',
    path: '/product.brand.list.json',
    tags: ['product'],
    description: 'Get list of brands from your store.',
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
      params: z.string().default('id,name,short_description,active,url').exactOptional(),
      brand_ids: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ product: z.array(BrandSchema).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
