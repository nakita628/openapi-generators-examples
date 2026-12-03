import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postRemindersDelete = os
  .route({
    method: 'POST',
    path: '/reminders.delete',
    tags: ['reminders'],
    description: 'Deletes a reminder.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.delete method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
