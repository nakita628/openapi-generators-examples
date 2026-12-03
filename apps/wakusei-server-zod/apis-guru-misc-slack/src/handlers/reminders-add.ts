import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
      .meta({ description: 'Schema for successful response from reminders.add method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
