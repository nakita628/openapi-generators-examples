import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OAuthTokenGenerateRequestSchema,
  OAuthTokenRefreshRequestSchema,
  OAuthTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthToken: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokenGenerateRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTokenRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokenRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
