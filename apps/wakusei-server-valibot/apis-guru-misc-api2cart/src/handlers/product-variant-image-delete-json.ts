import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteProductVariantImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.image.delete.json',
    tags: ['product'],
    description: 'Delete  image to product',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      product_id: v.string(),
      product_variant_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.string(),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
