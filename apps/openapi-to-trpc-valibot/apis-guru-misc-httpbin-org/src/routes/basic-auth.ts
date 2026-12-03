import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const basicAuthRouter = t.router({
  getBasicAuthUserPasswd: t.procedure
    .input(v.object({ user: v.string(), passwd: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
