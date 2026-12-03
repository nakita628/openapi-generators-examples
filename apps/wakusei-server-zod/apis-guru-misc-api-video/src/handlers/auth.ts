import { os } from '@orpc/server'
import {
  AccessTokenSchema,
  AuthenticatePayloadSchema,
  RefreshTokenPayloadSchema,
} from '../components'

export const postAuthApiKey = os
  .route({
    method: 'POST',
    path: '/auth/api-key',
    tags: ['Authentication'],
    summary: 'Authenticate',
    description:
      'To get started, submit your API key in the body of your request. api.video returns an access token that is valid for one hour (3600 seconds). A refresh token is also returned. View a [tutorial](https://api.video/blog/tutorials/authentication-tutorial) on authentication.\nAll tutorials using the [authentication endpoint](https://api.video/blog/endpoints/authenticate)',
    successDescription: 'Success',
  })
  .input(AuthenticatePayloadSchema)
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh',
    tags: ['Authentication'],
    summary: 'Refresh token',
    description:
      'Use the refresh endpoint with the refresh token you received when you first authenticated using the api-key endpoint. Send the refresh token in the body of your request. The api.video API returns a new access token that is valid for one hour (3600 seconds) and a new refresh token. \n',
    successDescription: 'Success',
  })
  .input(RefreshTokenPayloadSchema)
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
