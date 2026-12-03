import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
      v.description('Schema for successful response from reminders.add method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
