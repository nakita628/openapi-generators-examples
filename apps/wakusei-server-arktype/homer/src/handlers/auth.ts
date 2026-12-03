import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuthProvidersResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  OAuth2TokenExchangeSchema,
} from '../components'

export const postAuthSessions = os
  .route({
    method: 'POST',
    path: '/auth/sessions',
    tags: ['Auth'],
    summary: 'Create session (login)',
    successStatus: 201,
    successDescription: 'Session created',
  })
  .input(LoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/auth/sessions/{sessionId}',
    tags: ['Auth'],
    summary: 'Close session (logout)',
    successStatus: 204,
    successDescription: 'Session closed',
  })
  .input(type({ sessionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthProviders = os
  .route({
    method: 'GET',
    path: '/auth/providers',
    tags: ['Auth'],
    summary: 'List authentication providers',
    successDescription: 'Providers list',
  })
  .output(AuthProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthOauth2ProviderRedirect = os
  .route({
    method: 'GET',
    path: '/auth/oauth2/{provider}/redirect',
    tags: ['Auth'],
    summary: 'OAuth2 redirect',
  })
  .input(type({ provider: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthOauth2ProviderCallback = os
  .route({
    method: 'GET',
    path: '/auth/oauth2/{provider}/callback',
    tags: ['Auth'],
    summary: 'OAuth2 callback',
  })
  .input(type({ provider: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthOauth2Token = os
  .route({
    method: 'POST',
    path: '/auth/oauth2/token',
    tags: ['Auth'],
    summary: 'Exchange one-time token for JWT',
    successStatus: 201,
    successDescription: 'Token issued',
  })
  .input(OAuth2TokenExchangeSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
