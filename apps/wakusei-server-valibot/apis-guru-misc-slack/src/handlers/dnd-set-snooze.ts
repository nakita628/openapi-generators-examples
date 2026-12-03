import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postDndSetSnooze = os
  .route({
    method: 'POST',
    path: '/dnd.setSnooze',
    tags: ['dnd'],
    description: 'Turns on Do Not Disturb mode for the current user, or changes its duration.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({
        ok: DefsOkTrueSchema,
        snooze_enabled: v.boolean(),
        snooze_endtime: v.pipe(v.number(), v.integer()),
        snooze_remaining: v.pipe(v.number(), v.integer()),
      }),
      v.description('Schema for successful response from dnd.setSnooze method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
