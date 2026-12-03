import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersInfo = os
  .route({
    method: 'GET',
    path: '/reminders.info',
    tags: ['reminders'],
    description: 'Gets information about a reminder.',
    successDescription: 'Typical success response',
  })
  .input(type({ 'token?': type('string'), 'reminder?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema, '+': 'reject' }).describe(
      'Schema for successful response from reminders.info method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
