import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PriceEstimateSchema, ProductSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  getEstimatesPrice: t.procedure
    .input(
      v.object({
        start_latitude: v.number(),
        start_longitude: v.number(),
        end_latitude: v.number(),
        end_longitude: v.number(),
      }),
    )
    .output(v.array(PriceEstimateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEstimatesTime: t.procedure
    .input(
      v.object({
        start_latitude: v.number(),
        start_longitude: v.number(),
        customer_uuid: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        product_id: v.optional(v.string()),
      }),
    )
    .output(v.array(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
