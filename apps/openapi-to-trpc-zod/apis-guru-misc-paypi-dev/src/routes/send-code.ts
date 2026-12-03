import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sendCodeRouter = t.router({
  postSendCode: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .output(
      z.object({
        message: z.boolean().exactOptional(),
        success: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
