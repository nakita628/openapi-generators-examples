import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartDeleteJsonRouter = t.router({
  deleteCartDeleteJson: t.procedure
    .input(z.object({ delete_bridge: z.boolean().default(true).exactOptional() }))
    .output(
      z.object({
        result: z.object({ store: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
