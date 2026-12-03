import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      response_type: v.string(),
      client_id: v.string(),
      redirect_uri: v.string(),
      scope: v.optional(v.string()),
      force_login: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.partial(
      v.object({
        access_token: v.pipe(
          v.string(),
          v.metadata({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] }),
        ),
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('UNIX timestamp'),
          v.metadata({ examples: [1573979017] }),
        ),
        scope: v.pipe(v.string(), v.metadata({ examples: ['read write follow push'] })),
        token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
