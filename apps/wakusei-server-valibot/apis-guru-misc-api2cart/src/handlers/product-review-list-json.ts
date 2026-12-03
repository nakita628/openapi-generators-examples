import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductReviewSchema } from '../components'

export const getProductReviewListJson = os
  .route({
    method: 'GET',
    path: '/product.review.list.json',
    tags: ['product'],
    description: 'Get reviews of a specific product.',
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
      page_cursor: v.optional(v.string()),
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
      product_id: v.string(),
      ids: v.optional(v.string()),
      store_id: v.optional(v.string()),
      status: v.optional(v.string()),
      params: v.optional(
        v.optional(
          v.string(),
          'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
        ),
      ),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            reviews: v.array(ProductReviewSchema),
            total_count: v.pipe(v.number(), v.integer()),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
