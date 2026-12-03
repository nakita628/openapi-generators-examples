import { os } from '@orpc/server'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
} from '../components'

export const postAuth = os
  .route({
    method: 'POST',
    path: '/auth',
    tags: ['auth'],
    summary: 'Authenticate',
    description:
      '**Access policy**: public\nUse this environment(endpoint) to authenticate against Portainer using a username and password.',
    successDescription: 'Success',
  })
  .input(AuthAuthenticatePayloadSchema)
  .output(AuthAuthenticateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['auth'],
    summary: 'Logout',
    description: '**Access policy**: public',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthOauthValidate = os
  .route({
    method: 'POST',
    path: '/auth/oauth/validate',
    tags: ['auth'],
    summary: 'Authenticate with OAuth',
    description: '**Access policy**: public',
    successDescription: 'Success',
  })
  .input(AuthOauthPayloadSchema)
  .output(AuthAuthenticateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
