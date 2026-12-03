import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sessionRouter = t.router({
  postSessionForgotPasswordJson: t.procedure
    .input(z.strictObject({ login: z.string() }))
    .output(z.strictObject({ success: z.string(), user_found: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
