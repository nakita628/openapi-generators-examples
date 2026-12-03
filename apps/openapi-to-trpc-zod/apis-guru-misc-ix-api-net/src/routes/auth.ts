import { initTRPC, TRPCError } from '@trpc/server'
import { AuthTokenRequestSchema, AuthTokenSchema, RefreshTokenRequestSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthRefresh: t.procedure
    .input(RefreshTokenRequestSchema)
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .input(AuthTokenRequestSchema)
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
