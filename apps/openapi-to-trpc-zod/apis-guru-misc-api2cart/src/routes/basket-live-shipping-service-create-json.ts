import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const basketLiveShippingServiceCreateJsonRouter = t.router({
  postBasketLiveShippingServiceCreateJson: t.procedure
    .input(
      z.object({ store_id: z.string().exactOptional(), name: z.string(), callback: z.string() }),
    )
    .output(
      z.object({
        result: z.object({ id: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
