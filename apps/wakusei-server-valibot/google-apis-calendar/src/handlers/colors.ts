import { os } from '@orpc/server'
import * as v from 'valibot'
import { ColorsSchema } from '../components'

export const getColors = os
  .route({
    method: 'GET',
    path: '/colors',
    tags: ['colors'],
    description: 'Returns the color definitions for calendars and events.',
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
  .output(ColorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
