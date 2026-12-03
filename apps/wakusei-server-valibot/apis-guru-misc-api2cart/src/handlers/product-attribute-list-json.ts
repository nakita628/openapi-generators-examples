import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      product_id: v.string(),
      attribute_id: v.optional(v.string()),
      variant_id: v.optional(v.string()),
      page_cursor: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      attribute_group_id: v.optional(v.string()),
      set_name: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
      sort_by: v.optional(v.optional(v.string(), 'attribute_id')),
      sort_direction: v.optional(v.optional(v.string(), 'asc')),
      params: v.optional(v.optional(v.string(), 'attribute_id,name')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(ModelResponseProductAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
