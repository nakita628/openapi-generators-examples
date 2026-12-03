import { os } from '@orpc/server'
import { ConversionAccessTokenSchema, OauthAccessTokenSchema } from '../components'

export const postOauthConversionToken = os
  .route({
    method: 'POST',
    path: '/oauth/conversion_token',
    tags: ['oauth'],
    summary: 'Generate OAuth access token for conversion API',
    description:
      'Generate a new and long-lived OAuth access token dedicated for sending conversions using a valid access token.',
    successDescription: 'The request has succeeded.',
  })
  .output(ConversionAccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['oauth'],
    summary: 'Generate OAuth access token',
    description:
      'Generate a new OAuth access token using an authorization code; or refresh an existing one using a continuous refresh token.\n\nFollow the complete steps for [requesting and refreshing tokens](/docs/getting-started/set-up-authentication-and-authorization/).\n\n**Note:** If your app was created **before September 25, 2025**, make sure to set the `continuous_refresh` parameter to `true` to use the continuous refresh token (60-day expiration, refreshable indefinitely). Pinterest no longer supports the legacy refresh token (365-day expiration, hard limit).\n\nDisregard this note if your app was activated on or after September 25, 2025. You are automatically using the continuous refresh token.\n\nUse [Token Debugger](/docs/developer-tools/token-debugger/) to validate and inspect your access token.\n',
    successDescription: 'The request has succeeded.',
  })
  .output(OauthAccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthTokenRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/token/revoke',
    tags: ['oauth'],
    summary: 'Revoke a token',
    description:
      'Revokes an access or refresh token. Only tokens issued for system users are currently supported. Revoked tokens become immediately invalid and unusable.',
    successDescription: 'The request has succeeded.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
