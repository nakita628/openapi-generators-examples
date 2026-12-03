import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({
        description: 'Schema for successful response from chat.deleteScheduledMessage method',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
