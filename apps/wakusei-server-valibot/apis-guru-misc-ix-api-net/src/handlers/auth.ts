import { os } from '@orpc/server'
import { AuthTokenRequestSchema, AuthTokenSchema, RefreshTokenRequestSchema } from '../components'

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh',
    tags: ['auth'],
    description:
      'Reauthenticate the API user, issue a new `access_token`\nand `refresh_token` pair by providing the `refresh_token`\nin the request body.',
    successStatus: 201,
    successDescription: 'AuthToken',
  })
  .input(RefreshTokenRequestSchema)
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthToken = os
  .route({
    method: 'POST',
    path: '/auth/token',
    tags: ['auth'],
    description: 'Authenticate an API user identified by `api_key` and\n`api_secret`.',
    successStatus: 201,
    successDescription: 'AuthToken',
  })
  .input(AuthTokenRequestSchema)
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
