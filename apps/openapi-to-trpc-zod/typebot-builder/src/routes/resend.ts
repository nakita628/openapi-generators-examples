import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResendWebhook: t.procedure
    .input(z.string())
    .output(z.object({ message: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
