import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSecurityCsrfToken = os
  .route({
    method: 'GET',
    path: '/security/csrf_token/',
    tags: ['Security'],
    description: 'Fetch the CSRF token',
    successDescription: 'Result contains the CSRF token',
  })
  .output(type({ 'result?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityLogin = os
  .route({
    method: 'POST',
    path: '/security/login',
    tags: ['Security'],
    description: 'Authenticate and get a JWT access and refresh token',
    successDescription: 'Authentication Successful',
  })
  .input(
    type({
      'password?': type('string').describe('The password for authentication'),
      'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
      'refresh?': type('boolean').describe('If true a refresh token is provided also'),
      'username?': type('string').describe('The username for authentication'),
    }),
  )
  .output(type({ 'access_token?': 'string', 'refresh_token?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRefresh = os
  .route({
    method: 'POST',
    path: '/security/refresh',
    tags: ['Security'],
    description: 'Use the refresh token to get a new JWT access token',
    successDescription: 'Refresh Successful',
  })
  .output(type({ 'access_token?': type('string').describe('A new refreshed access token') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
