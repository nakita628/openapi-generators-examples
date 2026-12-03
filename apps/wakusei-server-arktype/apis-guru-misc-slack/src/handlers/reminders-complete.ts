import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postRemindersComplete = os
  .route({
    method: 'POST',
    path: '/reminders.complete',
    tags: ['reminders'],
    description: 'Marks a reminder as complete.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.complete method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
