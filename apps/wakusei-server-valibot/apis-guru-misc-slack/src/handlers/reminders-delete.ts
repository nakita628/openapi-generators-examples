import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postRemindersDelete = os
  .route({
    method: 'POST',
    path: '/reminders.delete',
    tags: ['reminders'],
    description: 'Deletes a reminder.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from reminders.delete method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
