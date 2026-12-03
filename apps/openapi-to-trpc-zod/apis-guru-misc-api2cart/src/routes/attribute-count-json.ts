import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attributeCountJsonRouter = t.router({
  getAttributeCountJson: t.procedure
    .input(
      z.object({
        type: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        visible: z.boolean().exactOptional(),
        required: z.boolean().exactOptional(),
        system: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ attributes_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
