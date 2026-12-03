import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      dnd_enabled: 'boolean',
      next_dnd_end_ts: 'number.integer',
      next_dnd_start_ts: 'number.integer',
      ok: DefsOkTrueSchema,
      snooze_enabled: 'boolean',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.endSnooze method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
