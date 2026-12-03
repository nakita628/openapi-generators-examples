import { os } from '@orpc/server'
import * as v from 'valibot'
import { AboutSchema } from '../components'

export const getAbout = os
  .route({
    method: 'GET',
    path: '/about',
    tags: ['about'],
    description: "Gets information about the user, the user's Drive, and system capabilities.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
  .output(AboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
