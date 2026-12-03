import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OAuthIntrospectRequestSchema,
  OAuthIntrospectResponseSchema,
  OAuthRevokeRequestSchema,
  OAuthRevokeResponseSchema,
  OAuthTokenRequestSchema,
  OAuthTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthToken: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthIntrospect: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthIntrospectRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthIntrospectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthRevokeRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthRevokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
