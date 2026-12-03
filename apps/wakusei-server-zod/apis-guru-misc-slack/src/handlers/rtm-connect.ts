import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string(),
      batch_presence_aware: z.stringbool().exactOptional(),
      presence_sub: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        self: z.strictObject({ id: DefsUserIdSchema, name: z.string() }),
        team: z.strictObject({ domain: z.string(), id: DefsTeamSchema, name: z.string() }),
        url: z.url(),
      })
      .meta({ description: 'Schema for successful response from rtm.connect method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
