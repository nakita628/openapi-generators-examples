import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AuthProvidersResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  OAuth2TokenExchangeSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthSessions: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthProviders: t.procedure.output(AuthProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthOauth2ProviderRedirect: t.procedure.input(v.object({ provider: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthOauth2ProviderCallback: t.procedure.input(v.object({ provider: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthOauth2Token: t.procedure
    .input(OAuth2TokenExchangeSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
