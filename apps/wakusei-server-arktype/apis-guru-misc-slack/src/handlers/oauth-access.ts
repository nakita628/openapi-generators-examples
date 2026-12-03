import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getOauthAccess = os
  .route({
    method: 'GET',
    path: '/oauth.access',
    tags: ['oauth'],
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    successDescription: 'Successful user token negotiation for a single scope',
  })
  .input(
    type({
      'client_id?': type('string'),
      'client_secret?': type('string'),
      'code?': type('string'),
      'redirect_uri?': type('string'),
      'single_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
