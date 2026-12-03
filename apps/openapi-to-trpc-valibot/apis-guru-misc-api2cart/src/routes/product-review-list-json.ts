import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductReviewSchema } from '../components'

const t = initTRPC.create()

export const productReviewListJsonRouter = t.router({
  getProductReviewListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        page_cursor: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        product_id: v.string(),
        ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        status: v.optional(v.string()),
        params: v.optional(
          v.string(),
          'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
