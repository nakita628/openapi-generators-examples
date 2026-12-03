import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersIdentityRouter = t.router({
  getUsersIdentity: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(
      v.pipe(v.any(), v.description('Schema for successful response from users.identity method')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
