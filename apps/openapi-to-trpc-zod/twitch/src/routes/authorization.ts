import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetAuthorizationByUserResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  getAuthorizationUsers: t.procedure
    .input(z.object({ user_id: z.array(z.string()) }))
    .output(GetAuthorizationByUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
