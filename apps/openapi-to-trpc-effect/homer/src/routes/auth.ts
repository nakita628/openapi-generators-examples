import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthProvidersResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  OAuth2TokenExchangeSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthSessions: t.procedure
    .input(Schema.toStandardSchemaV1(LoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthProviders: t.procedure
    .output(Schema.toStandardSchemaV1(AuthProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthOauth2ProviderRedirect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthOauth2ProviderCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthOauth2Token: t.procedure
    .input(Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
