import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      email: z
        .string()
        .meta({
          description: "Email address of the user you're retrieving the access token for.",
          examples: ['admin@example.com'],
        }),
      password: z.string().meta({ description: 'Password of the user.', examples: ['password'] }),
      mode: z
        .enum(['json', 'cookie', 'session'])
        .default('json')
        .meta({
          description:
            'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        })
        .exactOptional(),
      otp: z
        .string()
        .meta({ description: "The user's one-time-password (if MFA is enabled)." })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          access_token: z
            .string()
            .meta({ examples: ['eyJhbGciOiJI...'] })
            .exactOptional(),
          expires: z
            .int()
            .meta({ examples: [900] })
            .exactOptional(),
          refresh_token: z
            .string()
            .meta({ examples: ['yuOJkjdPXMd...'] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      refresh_token: z
        .string()
        .meta({
          description: "JWT access token you want to refresh. This token can't be expired.",
          examples: ['eyJ0eXAiOiJKV...'],
        })
        .exactOptional(),
      mode: z
        .enum(['json', 'cookie', 'session'])
        .default('json')
        .meta({
          description:
            'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          access_token: z
            .string()
            .meta({ examples: ['eyJhbGciOiJI...'] })
            .exactOptional(),
          expires: z
            .int()
            .meta({ examples: [900] })
            .exactOptional(),
          refresh_token: z
            .string()
            .meta({ examples: ['Gy-caJMpmGTA...'] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      refresh_token: z
        .string()
        .meta({
          description:
            "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
          examples: ['eyJ0eXAiOiJKV...'],
        })
        .exactOptional(),
      mode: z
        .enum(['json', 'cookie', 'session'])
        .meta({
          description:
            'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        })
        .exactOptional(),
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
    z.object({
      email: z
        .string()
        .meta({
          description: "Email address of the user you're requesting a reset for.",
          examples: ['admin@example.com'],
        }),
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
    z.object({
      token: z
        .string()
        .meta({
          description: 'One-time use JWT token that is used to verify the user.',
          examples: ['eyJ0eXAiOiJKV1Qi...'],
        }),
      password: z
        .string()
        .meta({ description: 'New password for the user.', examples: ['password'] }),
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
    z.object({
      public: z.boolean().exactOptional(),
      data: z
        .array(z.string())
        .meta({ examples: [['github', 'facebook']] })
        .exactOptional(),
    }),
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
  .input(z.object({ provider: z.string(), redirect: z.string().exactOptional() }))
  .output(
    z.object({
      public: z.boolean().exactOptional(),
      data: z.object({ token: z.string().exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
