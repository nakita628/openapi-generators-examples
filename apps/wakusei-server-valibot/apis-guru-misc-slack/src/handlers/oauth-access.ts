import { os } from '@orpc/server'
import * as v from 'valibot'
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
