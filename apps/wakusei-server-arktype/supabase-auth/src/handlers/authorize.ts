import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAuthorize = os
  .route({
    method: 'GET',
    path: '/authorize',
    tags: ['oauth-client'],
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
  })
  .input(
    type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'invite_token?': type('string'),
      'redirect_to?': type('string.url'),
      'code_challenge_method?': type("'plain' | 's256'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
