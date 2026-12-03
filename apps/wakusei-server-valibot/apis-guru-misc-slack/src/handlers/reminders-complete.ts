import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from reminders.complete method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
