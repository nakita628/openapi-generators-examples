import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getDndInfo = os
  .route({
    method: 'GET',
    path: '/dnd.info',
    tags: ['dnd'],
    description: "Retrieves a user's current Do Not Disturb status.",
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.optional(v.string()), user: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({
        dnd_enabled: v.boolean(),
        next_dnd_end_ts: v.pipe(v.number(), v.integer()),
        next_dnd_start_ts: v.pipe(v.number(), v.integer()),
        ok: DefsOkTrueSchema,
        snooze_enabled: v.optional(v.boolean()),
        snooze_endtime: v.optional(v.pipe(v.number(), v.integer())),
        snooze_remaining: v.optional(v.pipe(v.number(), v.integer())),
      }),
      v.description('Schema for successful response from dnd.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
