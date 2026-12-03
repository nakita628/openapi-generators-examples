import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const postRemindersAdd = os
  .route({
    method: 'POST',
    path: '/reminders.add',
    tags: ['reminders'],
    description: 'Creates a reminder.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.add method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
