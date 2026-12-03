import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const passwordForgottenRouter = t.router({
  getPasswordForgotten: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgotten: t.procedure
    .input(v.partial(v.object({ login: v.string(), drop_tokens: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPasswordForgottenKey: t.procedure.input(v.object({ key: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgottenKey: t.procedure
    .input(
      v.object({ key: v.string(), pass: v.optional(v.string()), pass2: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
