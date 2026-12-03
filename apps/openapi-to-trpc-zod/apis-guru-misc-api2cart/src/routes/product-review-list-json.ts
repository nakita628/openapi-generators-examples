import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductReviewSchema } from '../components'

const t = initTRPC.create()

export const productReviewListJsonRouter = t.router({
  getProductReviewListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        page_cursor: z.string().exactOptional(),
        count: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
