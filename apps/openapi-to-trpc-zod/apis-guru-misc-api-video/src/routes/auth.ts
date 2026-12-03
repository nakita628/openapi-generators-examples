import { initTRPC, TRPCError } from '@trpc/server'
import {
  AccessTokenSchema,
  AuthenticatePayloadSchema,
  RefreshTokenPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthApiKey: t.procedure
    .input(AuthenticatePayloadSchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(RefreshTokenPayloadSchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
