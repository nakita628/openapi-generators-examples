import { os } from '@orpc/server'
import * as z from 'zod'

export const getSecurityCsrfToken = os
  .route({
    method: 'GET',
    path: '/security/csrf_token/',
    tags: ['Security'],
    description: 'Fetch the CSRF token',
    successDescription: 'Result contains the CSRF token',
  })
  .output(z.object({ result: z.string().exactOptional() }))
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
    z.object({
      password: z
        .string()
        .meta({ description: 'The password for authentication', examples: ['complex-password'] })
        .exactOptional(),
      provider: z
        .enum(['db', 'ldap'])
        .meta({ description: 'Choose an authentication provider', examples: ['db'] })
        .exactOptional(),
      refresh: z
        .boolean()
        .meta({ description: 'If true a refresh token is provided also', examples: [true] })
        .exactOptional(),
      username: z
        .string()
        .meta({ description: 'The username for authentication', examples: ['admin'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      access_token: z.string().exactOptional(),
      refresh_token: z.string().exactOptional(),
    }),
  )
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
    z.object({
      access_token: z
        .string()
        .meta({ description: 'A new refreshed access token' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
