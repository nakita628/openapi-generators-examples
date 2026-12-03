import { os } from '@orpc/server'
import * as z from 'zod'

export const getOauthAuthorize = os
  .route({
    method: 'GET',
    path: '/oauth/authorize',
    tags: ['oauth'],
    description:
      'Displays an authorization form to the user. If approved, it will create and return an authorization code, then redirect to the desired redirect_uri, or show the authorization code if urn:ietf:wg:oauth:2.0:oob was requested. The authorization code can be used while requesting a token to obtain access to user-level methods.',
    successDescription: 'The authorization code will be returned as a query parameter named code.',
  })
  .input(
    z.object({
      response_type: z.string(),
      client_id: z.string(),
      redirect_uri: z.string(),
      scope: z.string().exactOptional(),
      force_login: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthRevoke = os
  .route({
    method: 'POST',
    path: '/oauth/revoke',
    tags: ['oauth'],
    description: 'Revoke an access token to make it no longer valid for use.',
    successDescription:
      'If you own the provided token, the API call will provide an empty response. This operation is idempotent, so calling this API multiple times will still return OK.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['oauth'],
    description: 'Returns an access token, to be used during API calls that are not public.',
    successDescription:
      'Store this access_token for later use with auth-required methods. The token should be passed as an HTTP Authorization header when making API calls, with the value Bearer access_token',
  })
  .output(
    z.object({
      access_token: z
        .string()
        .meta({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'UNIX timestamp', examples: [1573979017] })
        .exactOptional(),
      scope: z
        .string()
        .meta({ examples: ['read write follow push'] })
        .exactOptional(),
      token_type: z
        .string()
        .meta({ examples: ['Bearer'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
