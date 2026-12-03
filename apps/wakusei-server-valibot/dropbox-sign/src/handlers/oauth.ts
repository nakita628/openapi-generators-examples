import { os } from '@orpc/server'
import {
  OAuthTokenGenerateRequestSchema,
  OAuthTokenRefreshRequestSchema,
  OAuthTokenResponseSchema,
} from '../components'

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['OAuth'],
    summary: 'OAuth Token Generate',
    description:
      'Once you have retrieved the code from the user callback, you will need to exchange it for an access token via a backend call.',
    successDescription: 'successful operation',
  })
  .input(OAuthTokenGenerateRequestSchema)
  .output(OAuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthTokenRefresh = os
  .route({
    method: 'POST',
    path: '/oauth/token?refresh',
    tags: ['OAuth'],
    summary: 'OAuth Token Refresh',
    description:
      'Access tokens are only valid for a given period of time (typically one hour) for security reasons. Whenever acquiring an new access token its TTL is also given (see `expires_in`), along with a refresh token that can be used to acquire a new access token after the current one has expired.',
    successDescription: 'successful operation',
  })
  .input(OAuthTokenRefreshRequestSchema)
  .output(OAuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
