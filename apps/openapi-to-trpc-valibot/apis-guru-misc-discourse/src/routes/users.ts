import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersPasswordResetTokenJson: t.procedure
    .input(v.object({ token: v.string(), password: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
