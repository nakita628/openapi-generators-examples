import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartScriptDeleteJsonRouter = t.router({
  deleteCartScriptDeleteJson: t.procedure
    .input(z.object({ id: z.string(), store_id: z.string().exactOptional() }))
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
