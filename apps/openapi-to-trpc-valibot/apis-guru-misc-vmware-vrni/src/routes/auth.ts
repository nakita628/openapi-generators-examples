import { initTRPC, TRPCError } from '@trpc/server'
import { TokenSchema, UserCredentialSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthToken: t.procedure
    .input(UserCredentialSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
