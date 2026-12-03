import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      email: v.pipe(
        v.string(),
        v.description("Email address of the user you're retrieving the access token for."),
        v.metadata({ examples: ['admin@example.com'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Password of the user.'),
        v.metadata({ examples: ['password'] }),
      ),
      mode: v.pipe(
        v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
        v.description(
          'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
      ),
      otp: v.optional(
        v.pipe(v.string(), v.description("The user's one-time-password (if MFA is enabled).")),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            access_token: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJI...'] })),
            expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
            refresh_token: v.pipe(v.string(), v.metadata({ examples: ['yuOJkjdPXMd...'] })),
          }),
        ),
      }),
    ),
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
    v.object({
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.description("JWT access token you want to refresh. This token can't be expired."),
          v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
        ),
      ),
      mode: v.pipe(
        v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
        v.description(
          'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            access_token: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJI...'] })),
            expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
            refresh_token: v.pipe(v.string(), v.metadata({ examples: ['Gy-caJMpmGTA...'] })),
          }),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        refresh_token: v.pipe(
          v.string(),
          v.description(
            "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
          ),
          v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
        ),
        mode: v.pipe(
          v.picklist(['json', 'cookie', 'session']),
          v.description(
            'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
          ),
        ),
      }),
    ),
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
    v.object({
      email: v.pipe(
        v.string(),
        v.description("Email address of the user you're requesting a reset for."),
        v.metadata({ examples: ['admin@example.com'] }),
      ),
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
    v.object({
      token: v.pipe(
        v.string(),
        v.description('One-time use JWT token that is used to verify the user.'),
        v.metadata({ examples: ['eyJ0eXAiOiJKV1Qi...'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('New password for the user.'),
        v.metadata({ examples: ['password'] }),
      ),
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
  .output(
    v.partial(
      v.object({
        public: v.boolean(),
        data: v.pipe(v.array(v.string()), v.metadata({ examples: [['github', 'facebook']] })),
      }),
    ),
  )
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
  .input(v.object({ provider: v.string(), redirect: v.optional(v.string()) }))
  .output(
    v.partial(v.object({ public: v.boolean(), data: v.partial(v.object({ token: v.string() })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
