import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productStoreAssignJsonRouter = t.router({
  postProductStoreAssignJson: t.procedure
    .input(z.object({ product_id: z.string(), store_id: z.string() }))
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
