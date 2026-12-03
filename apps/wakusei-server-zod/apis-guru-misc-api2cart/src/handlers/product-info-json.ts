import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

export const getProductInfoJson = os
  .route({
    method: 'GET',
    path: '/product.info.json',
    tags: ['product'],
    description: 'Get product info about product ID *** or specify other product ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: ProductSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
