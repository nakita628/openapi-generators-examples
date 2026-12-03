import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BasketLiveShippingServiceSchema } from '../components'

const t = initTRPC.create()

export const basketLiveShippingServiceListJsonRouter = t.router({
  getBasketLiveShippingServiceListJson: t.procedure
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            live_shipping_services: z.array(BasketLiveShippingServiceSchema).exactOptional(),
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
