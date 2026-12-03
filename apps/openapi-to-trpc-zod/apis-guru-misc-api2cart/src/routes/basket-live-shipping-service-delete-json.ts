import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const basketLiveShippingServiceDeleteJsonRouter = t.router({
  deleteBasketLiveShippingServiceDeleteJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
