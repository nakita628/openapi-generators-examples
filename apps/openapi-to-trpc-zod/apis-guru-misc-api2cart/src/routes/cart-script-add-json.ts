import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartScriptAddJsonRouter = t.router({
  postCartScriptAddJson: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        html: z.string().exactOptional(),
        src: z.string().exactOptional(),
        load_method: z.string().exactOptional(),
        scope: z.string().default('storefront').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ script_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
