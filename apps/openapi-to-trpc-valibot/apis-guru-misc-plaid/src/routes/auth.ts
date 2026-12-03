import { initTRPC, TRPCError } from '@trpc/server'
import { AuthGetRequestSchema, AuthGetResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthGet: t.procedure
    .input(AuthGetRequestSchema)
    .output(AuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
