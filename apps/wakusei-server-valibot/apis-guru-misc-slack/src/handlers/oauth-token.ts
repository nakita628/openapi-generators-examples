import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      client_id: v.optional(v.string()),
      client_secret: v.optional(v.string()),
      code: v.optional(v.string()),
      redirect_uri: v.optional(v.string()),
      single_channel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
