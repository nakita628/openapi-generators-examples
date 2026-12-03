import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getDndInfo = os
  .route({
    method: 'GET',
    path: '/dnd.info',
    tags: ['dnd'],
    description: "Retrieves a user's current Do Not Disturb status.",
    successDescription: 'Typical success response',
  })
  .input(type({ 'token?': type('string'), 'user?': type('string') }))
  .output(
    type({
      dnd_enabled: 'boolean',
      next_dnd_end_ts: 'number.integer',
      next_dnd_start_ts: 'number.integer',
      ok: DefsOkTrueSchema,
      'snooze_enabled?': 'boolean',
      'snooze_endtime?': 'number.integer',
      'snooze_remaining?': 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from dnd.info method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
