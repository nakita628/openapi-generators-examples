import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAuthFirstTimeLogin = os
  .route({
    method: 'GET',
    path: '/auth/first_time_login',
    tags: ['Auth'],
    summary: 'First Time Login',
    description:
      '**Access:** Public — no authentication required.\n\nReturn whether the admin first-time login help flag is set in config.\n\nThis endpoint is intentionally unauthenticated so the login page can\nquery it before a user is authenticated.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuth = os
  .route({
    method: 'GET',
    path: '/auth',
    tags: ['Auth'],
    summary: 'Authenticate request',
    description:
      '**Access:** Public — no authentication required.\n\nAuthenticates the current request based on proxy headers or JWT token. This endpoint verifies authentication credentials and manages JWT token refresh. On success, no JSON body is returned; authentication state is communicated via response headers and cookies.',
    successStatus: 202,
    successDescription: 'Authentication Accepted (no response body)',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
