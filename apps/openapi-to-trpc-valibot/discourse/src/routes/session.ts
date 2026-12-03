import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sessionRouter = t.router({
  postSessionForgotPasswordJson: t.procedure
    .input(v.strictObject({ login: v.string() }))
    .output(v.strictObject({ success: v.string(), user_found: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
