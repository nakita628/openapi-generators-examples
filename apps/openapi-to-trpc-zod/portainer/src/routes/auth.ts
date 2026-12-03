import { initTRPC, TRPCError } from '@trpc/server'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(AuthAuthenticatePayloadSchema)
    .output(AuthAuthenticateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthOauthValidate: t.procedure
    .input(AuthOauthPayloadSchema)
    .output(AuthAuthenticateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
