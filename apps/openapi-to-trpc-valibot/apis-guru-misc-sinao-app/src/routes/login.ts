import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
