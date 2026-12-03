import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductAttributeValueUnsetJson = os
  .route({
    method: 'POST',
    path: '/product.attribute.value.unset.json',
    tags: ['product'],
    description: 'Removes attribute value for a product.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      attribute_id: z.string(),
      store_id: z.string().exactOptional(),
      include_default: z.stringbool().default(false).exactOptional(),
      reindex: z.stringbool().default(true).exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ success: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
