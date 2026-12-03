import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const magiclinkRouter = t.router({
  postMagiclink: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.email()),
        data: v.optional(v.object({})),
        gotrue_meta_security: v.optional(GoTrueSecuritySchema),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
