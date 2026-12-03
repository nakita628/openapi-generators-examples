import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCartCouponListSchema } from '../components'

const t = initTRPC.create()

export const cartCouponListJsonRouter = t.router({
  getCartCouponListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        coupons_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        date_start_from: z.string().exactOptional(),
        date_start_to: z.string().exactOptional(),
        date_end_from: z.string().exactOptional(),
        date_end_to: z.string().exactOptional(),
        avail: z.boolean().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('id,code,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartCouponListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
