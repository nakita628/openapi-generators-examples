import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeAssignGroupJsonRouter = t.router({
  postAttributeAssignGroupJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        group_id: z.string(),
        attribute_set_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
