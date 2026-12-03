import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartValidateJsonRouter = t.router({
  getCartValidateJson: t.procedure
    .input(z.object({ validate_version: z.boolean().default(false).exactOptional() }))
    .output(
      z.object({
        result: z.object({ status: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
