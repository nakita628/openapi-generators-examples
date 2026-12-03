import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['Authentication'],
    summary: 'Retrieve a Temporary Access Token',
    description: 'Retrieve a Temporary Access Token',
    successDescription: 'Successful authentification',
  })
  .input(
    type({
      email: type('string').describe(
        "Email address of the user you're retrieving the access token for.",
      ),
      password: type('string').describe('Password of the user.'),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
      ),
      'otp?': type('string').describe("The user's one-time-password (if MFA is enabled)."),
    }),
  )
  .output(
    type({
      'data?': type({
        'access_token?': 'string',
        'expires?': 'number.integer',
        'refresh_token?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh',
    tags: ['Authentication'],
    summary: 'Refresh Token',
    description: 'Refresh a Temporary Access Token.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'refresh_token?': type('string').describe(
        "JWT access token you want to refresh. This token can't be expired.",
      ),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'access_token?': 'string',
        'expires?': 'number.integer',
        'refresh_token?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['Authentication'],
    summary: 'Log Out',
    description: 'Log Out',
    successDescription: 'Request successful',
  })
  .input(
    type({
      'refresh_token?': type('string').describe(
        "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
      ),
      'mode?': type("'json' | 'cookie' | 'session'").describe(
        'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPasswordRequest = os
  .route({
    method: 'POST',
    path: '/auth/password/request',
    tags: ['Authentication'],
    summary: 'Request a Password Reset',
    description:
      'Request that a password reset email be sent. This does not apply to users authenticated through external providers (OAuth, SAML, LDAP, etc.).',
    successStatus: 201,
  })
  .input(
    type({
      email: type('string').describe("Email address of the user you're requesting a reset for."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPasswordReset = os
  .route({
    method: 'POST',
    path: '/auth/password/reset',
    tags: ['Authentication'],
    summary: 'Reset a Password',
    description:
      'The request a password reset endpoint sends an email with a link to the admin app which in turn uses this endpoint to allow the user to reset their password.',
    successStatus: 201,
  })
  .input(
    type({
      token: type('string').describe('One-time use JWT token that is used to verify the user.'),
      password: type('string').describe('New password for the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthOauth = os
  .route({
    method: 'GET',
    path: '/auth/oauth',
    tags: ['Authentication'],
    summary: 'List OAuth Providers',
    description: 'List configured OAuth providers.',
    successDescription: 'Successful request',
  })
  .output(type({ 'public?': 'boolean', 'data?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthOauthProvider = os
  .route({
    method: 'GET',
    path: '/auth/oauth/{provider}',
    tags: ['Authentication'],
    summary: 'Authenticated using an OAuth provider',
    description: 'Start OAuth flow using the specified provider',
    successDescription: 'Successful request',
  })
  .input(type({ provider: type('string'), 'redirect?': type('string') }))
  .output(type({ 'public?': 'boolean', 'data?': type({ 'token?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
