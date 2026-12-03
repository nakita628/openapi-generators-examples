import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

export const getRemindersInfo = os
  .route({
    method: 'GET',
    path: '/reminders.info',
    tags: ['reminders'],
    description: 'Gets information about a reminder.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string().exactOptional(), reminder: z.string().exactOptional() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema })
      .meta({ description: 'Schema for successful response from reminders.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
