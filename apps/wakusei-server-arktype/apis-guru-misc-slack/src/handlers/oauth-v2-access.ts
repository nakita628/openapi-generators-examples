import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getOauthV2Access = os
  .route({
    method: 'GET',
    path: '/oauth.v2.access',
    tags: ['oauth.v2', 'oauth'],
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    successDescription: 'Successful token request with scopes for both a bot user and a user token',
  })
  .input(
    type({
      'client_id?': type('string'),
      'client_secret?': type('string'),
      code: type('string'),
      'redirect_uri?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
