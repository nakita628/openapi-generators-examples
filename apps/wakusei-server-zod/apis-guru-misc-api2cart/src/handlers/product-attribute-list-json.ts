import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseProductAttributeListSchema } from '../components'

export const getProductAttributeListJson = os
  .route({
    method: 'GET',
    path: '/product.attribute.list.json',
    tags: ['product'],
    description: 'Get list of attributes and values.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      attribute_id: z.string().exactOptional(),
      variant_id: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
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
      attribute_group_id: z.string().exactOptional(),
      set_name: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      sort_by: z.string().default('attribute_id').exactOptional(),
      sort_direction: z.string().default('asc').exactOptional(),
      params: z.string().default('attribute_id,name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseProductAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
