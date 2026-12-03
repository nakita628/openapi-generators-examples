import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bridgeDeleteJsonRouter = t.router({
  postBridgeDeleteJson: t.procedure
    .output(
      z.object({
        result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
