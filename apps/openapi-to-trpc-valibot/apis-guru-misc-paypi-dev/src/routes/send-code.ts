import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sendCodeRouter = t.router({
  postSendCode: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .output(v.object({ message: v.optional(v.boolean()), success: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
