import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSettingsId = os
  .route({
    method: 'GET',
    path: '/settings/{id}',
    tags: ['settings'],
    description: 'Gets a single setting by ID.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.string(),
      alt: v.optional(v.optional(v.literal('json'), 'json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
