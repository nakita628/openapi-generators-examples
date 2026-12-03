import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productDeleteJsonRouter = t.router({
  deleteProductDeleteJson: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z.object({ delete_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
