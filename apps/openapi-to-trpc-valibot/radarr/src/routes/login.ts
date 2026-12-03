import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const loginRouter = t.router({
  getLoginSso: t.procedure
    .input(
      v.object({ returnUrl: v.optional(v.string()), rememberMe: v.optional(v.boolean(), false) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogin: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLogin: t.procedure.input(v.partial(v.object({ returnUrl: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
