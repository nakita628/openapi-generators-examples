import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const recoverRouter = t.router({
  postRecover: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.email()),
        code_challenge: v.optional(v.string()),
        code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
        gotrue_meta_security: v.optional(GoTrueSecuritySchema),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
