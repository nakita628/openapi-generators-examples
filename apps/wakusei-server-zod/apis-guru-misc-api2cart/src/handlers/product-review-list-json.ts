import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      product_id: z.string(),
      ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      params: z
        .string()
        .default(
          'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
        )
        .exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          reviews: z.array(ProductReviewSchema).exactOptional(),
          total_count: z.int().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
