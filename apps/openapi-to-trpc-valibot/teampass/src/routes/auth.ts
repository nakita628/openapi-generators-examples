import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogout: t.procedure
    .output(v.partial(v.object({ error: v.boolean(), message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
