import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersList = os
  .route({
    method: 'GET',
    path: '/reminders.list',
    tags: ['reminders'],
    description: 'Lists all reminders created by or for a given user.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, reminders: v.array(ObjsReminderSchema) }),
      v.description('Schema for successful response from reminders.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
