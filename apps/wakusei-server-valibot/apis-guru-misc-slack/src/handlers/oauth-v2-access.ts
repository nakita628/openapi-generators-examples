import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      client_id: v.optional(v.string()),
      client_secret: v.optional(v.string()),
      code: v.string(),
      redirect_uri: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
