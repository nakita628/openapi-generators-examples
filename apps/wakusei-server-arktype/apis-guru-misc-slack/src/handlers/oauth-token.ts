import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getOauthToken = os
  .route({
    method: 'GET',
    path: '/oauth.token',
    tags: ['oauth'],
    description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    successDescription:
      'Success example using a workspace app produces a very different kind of response',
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
