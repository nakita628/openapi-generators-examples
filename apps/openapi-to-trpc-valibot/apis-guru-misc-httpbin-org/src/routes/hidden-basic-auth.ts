import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hiddenBasicAuthRouter = t.router({
  getHiddenBasicAuthUserPasswd: t.procedure
    .input(v.object({ user: v.string(), passwd: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
