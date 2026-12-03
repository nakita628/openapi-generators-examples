import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeTypeListJsonRouter = t.router({
  getAttributeTypeListJson: t.procedure
    .output(
      z.object({
        result: z.object({ attribute_type: z.array(z.string()).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
