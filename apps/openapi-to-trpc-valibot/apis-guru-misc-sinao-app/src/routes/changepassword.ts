import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const changepasswordRouter = t.router({
  postChangepassword: t.procedure
    .input(v.object({ forgotten_password_token: v.string(), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
