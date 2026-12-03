import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersList = os
  .route({
    method: 'GET',
    path: '/reminders.list',
    tags: ['reminders'],
    description: 'Lists all reminders created by or for a given user.',
    successDescription: 'Typical success response',
  })
  .input(type({ 'token?': type('string') }))
  .output(
    type({
      ok: DefsOkTrueSchema,
      reminders: type(ObjsReminderSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response from reminders.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
