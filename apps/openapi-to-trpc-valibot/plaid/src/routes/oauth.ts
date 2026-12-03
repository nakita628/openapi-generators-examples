import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(OAuthTokenRequestSchema)
    .output(OAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthIntrospect: t.procedure
    .input(OAuthIntrospectRequestSchema)
    .output(OAuthIntrospectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure
    .input(OAuthRevokeRequestSchema)
    .output(OAuthRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
