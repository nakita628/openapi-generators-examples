import { initTRPC, TRPCError } from '@trpc/server'
import {
  OAuthTokenGenerateRequestSchema,
  OAuthTokenRefreshRequestSchema,
  OAuthTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthToken: t.procedure
    .input(OAuthTokenGenerateRequestSchema)
    .output(OAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTokenRefresh: t.procedure
    .input(OAuthTokenRefreshRequestSchema)
    .output(OAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
