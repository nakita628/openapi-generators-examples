import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        password: v.pipe(v.string(), v.description('The new password for the account.')),
        resetToken: v.pipe(v.string(), v.description('The ITV reset token.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
