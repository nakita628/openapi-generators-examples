import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

export const getRtmConnect = os
  .route({
    method: 'GET',
    path: '/rtm.connect',
    tags: ['rtm'],
    description: 'Starts a Real Time Messaging session.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      batch_presence_aware: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      presence_sub: v.optional(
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
      v.strictObject({
        ok: DefsOkTrueSchema,
        self: v.strictObject({ id: DefsUserIdSchema, name: v.string() }),
        team: v.strictObject({ domain: v.string(), id: DefsTeamSchema, name: v.string() }),
        url: v.pipe(v.string(), v.url()),
      }),
      v.description('Schema for successful response from rtm.connect method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
