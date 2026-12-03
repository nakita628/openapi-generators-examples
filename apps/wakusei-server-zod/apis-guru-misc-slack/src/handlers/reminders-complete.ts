import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from reminders.complete method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
