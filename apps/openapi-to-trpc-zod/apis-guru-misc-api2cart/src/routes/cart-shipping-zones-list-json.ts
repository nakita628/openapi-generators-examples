import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CartShippingZoneSchema } from '../components'

const t = initTRPC.create()

export const cartShippingZonesListJsonRouter = t.router({
  getCartShippingZonesListJson: t.procedure
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,name,enabled').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CartShippingZoneSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
