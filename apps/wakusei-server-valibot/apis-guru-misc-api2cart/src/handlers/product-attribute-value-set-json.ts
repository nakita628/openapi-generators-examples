import { os } from '@orpc/server'
import * as v from 'valibot'

export const postProductAttributeValueSetJson = os
  .route({
    method: 'POST',
    path: '/product.attribute.value.set.json',
    tags: ['product'],
    description: 'Set attribute value to product.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      product_id: v.string(),
      attribute_id: v.optional(v.string()),
      attribute_group_id: v.optional(v.string()),
      attribute_name: v.optional(v.string()),
      value: v.optional(v.string()),
      value_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({ attribute_id: v.string(), product_id: v.string(), value_id: v.string() }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
