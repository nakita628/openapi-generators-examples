import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PriceEstimateSchema, ProductSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  getEstimatesPrice: t.procedure
    .input(
      z.object({
        start_latitude: z.number(),
        start_longitude: z.number(),
        end_latitude: z.number(),
        end_longitude: z.number(),
      }),
    )
    .output(z.array(PriceEstimateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEstimatesTime: t.procedure
    .input(
      z.object({
        start_latitude: z.number(),
        start_longitude: z.number(),
        customer_uuid: z.uuid().exactOptional(),
        product_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
