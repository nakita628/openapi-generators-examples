import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ok: DefsOkTrueSchema,
      snooze_enabled: 'boolean',
      snooze_endtime: 'number.integer',
      snooze_remaining: 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.setSnooze method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
