import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersList = os
  .route({
    method: 'GET',
    path: '/reminders.list',
    tags: ['reminders'],
    description: 'Lists all reminders created by or for a given user.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string().exactOptional() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, reminders: z.array(ObjsReminderSchema) })
      .meta({ description: 'Schema for successful response from reminders.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
