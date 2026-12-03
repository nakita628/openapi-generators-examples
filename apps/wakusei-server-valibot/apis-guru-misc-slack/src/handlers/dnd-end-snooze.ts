import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postDndEndSnooze = os
  .route({
    method: 'POST',
    path: '/dnd.endSnooze',
    tags: ['dnd'],
    description: "Ends the current user's snooze mode immediately.",
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({
        dnd_enabled: v.boolean(),
        next_dnd_end_ts: v.pipe(v.number(), v.integer()),
        next_dnd_start_ts: v.pipe(v.number(), v.integer()),
        ok: DefsOkTrueSchema,
        snooze_enabled: v.boolean(),
      }),
      v.description('Schema for successful response from dnd.endSnooze method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
