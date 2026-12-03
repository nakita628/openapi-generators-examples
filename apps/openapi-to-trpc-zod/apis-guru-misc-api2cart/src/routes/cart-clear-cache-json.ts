import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartClearCacheJsonRouter = t.router({
  postCartClearCacheJson: t.procedure
    .input(z.object({ cache_type: z.string() }))
    .output(
      z.object({
        result: z.object({ cache_cleared: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
