import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

export const getPublisherAccountIdProfiles = os
  .route({
    method: 'GET',
    path: '/publisher/{accountId}/profiles',
    tags: ['pubprofiles'],
    description: 'Gets the requested publisher profile(s) by publisher accountId.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(GetPublisherProfilesByAccountIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
