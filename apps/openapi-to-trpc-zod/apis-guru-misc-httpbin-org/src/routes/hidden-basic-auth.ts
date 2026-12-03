import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hiddenBasicAuthRouter = t.router({
  getHiddenBasicAuthUserPasswd: t.procedure
    .input(z.object({ user: z.string(), passwd: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
