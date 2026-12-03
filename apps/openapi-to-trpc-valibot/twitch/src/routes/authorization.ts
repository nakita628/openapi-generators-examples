import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAuthorizationByUserResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  getAuthorizationUsers: t.procedure
    .input(v.object({ user_id: v.array(v.string()) }))
    .output(GetAuthorizationByUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
