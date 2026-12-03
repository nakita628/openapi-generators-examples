import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postChatDeleteScheduledMessage = os
  .route({
    method: 'POST',
    path: '/chat.deleteScheduledMessage',
    tags: ['chat'],
    description: 'Deletes a pending scheduled message from the queue.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from chat.deleteScheduledMessage method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
