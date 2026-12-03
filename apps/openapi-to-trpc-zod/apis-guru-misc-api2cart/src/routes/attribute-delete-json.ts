import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeDeleteJsonRouter = t.router({
  deleteAttributeDeleteJson: t.procedure
    .input(z.object({ store_id: z.string().exactOptional(), id: z.string() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
