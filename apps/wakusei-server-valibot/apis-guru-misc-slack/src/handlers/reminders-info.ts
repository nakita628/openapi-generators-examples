import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersInfo = os
  .route({
    method: 'GET',
    path: '/reminders.info',
    tags: ['reminders'],
    description: 'Gets information about a reminder.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.optional(v.string()), reminder: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
      v.description('Schema for successful response from reminders.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
