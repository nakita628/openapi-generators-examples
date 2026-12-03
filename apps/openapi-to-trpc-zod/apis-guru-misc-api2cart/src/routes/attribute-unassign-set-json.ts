import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeUnassignSetJsonRouter = t.router({
  postAttributeUnassignSetJson: t.procedure
    .input(z.object({ id: z.string(), attribute_set_id: z.string() }))
    .output(
      z.object({
        result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
