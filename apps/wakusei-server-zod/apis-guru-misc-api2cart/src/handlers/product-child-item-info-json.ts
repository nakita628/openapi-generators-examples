import { os } from '@orpc/server'
import * as z from 'zod'
import { ChildSchema } from '../components'

export const getProductChildItemInfoJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.info.json',
    tags: ['product'],
    description: 'Get child for specific product.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('force_all').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      product_id: z.string(),
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: ChildSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
