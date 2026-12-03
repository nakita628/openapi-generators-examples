import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categoryDeleteJsonRouter = t.router({
  deleteCategoryDeleteJson: t.procedure
    .input(z.object({ id: z.string() }))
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
