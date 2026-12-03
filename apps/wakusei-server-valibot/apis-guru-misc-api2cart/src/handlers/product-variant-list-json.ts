import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

export const getProductVariantListJson = os
  .route({
    method: 'GET',
    path: '/product.variant.list.json',
    tags: ['product'],
    description: 'Get list variants.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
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
      params: v.optional(v.optional(v.string(), 'id,name,description,price')),
      exclude: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      category_id: v.optional(v.string()),
      product_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ variant: v.array(ProductSchema) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
