import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSecurityCsrfToken = os
  .route({
    method: 'GET',
    path: '/security/csrf_token/',
    tags: ['Security'],
    description: 'Fetch the CSRF token',
    successDescription: 'Result contains the CSRF token',
  })
  .output(v.partial(v.object({ result: v.string() })))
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
    v.partial(
      v.object({
        password: v.pipe(
          v.string(),
          v.description('The password for authentication'),
          v.metadata({ examples: ['complex-password'] }),
        ),
        provider: v.pipe(
          v.picklist(['db', 'ldap']),
          v.description('Choose an authentication provider'),
          v.metadata({ examples: ['db'] }),
        ),
        refresh: v.pipe(
          v.boolean(),
          v.description('If true a refresh token is provided also'),
          v.metadata({ examples: [true] }),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username for authentication'),
          v.metadata({ examples: ['admin'] }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityRefresh = os
  .route({
    method: 'POST',
    path: '/security/refresh',
    tags: ['Security'],
    description: 'Use the refresh token to get a new JWT access token',
    successDescription: 'Refresh Successful',
  })
  .output(
    v.partial(
      v.object({ access_token: v.pipe(v.string(), v.description('A new refreshed access token')) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
