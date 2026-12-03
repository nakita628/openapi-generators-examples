import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeUpdateJsonRouter = t.router({
  postAttributeUpdateJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
