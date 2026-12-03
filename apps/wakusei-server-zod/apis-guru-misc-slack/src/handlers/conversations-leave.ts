import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsLeave = os
  .route({
    method: 'POST',
    path: '/conversations.leave',
    tags: ['conversations'],
    description: 'Leaves a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ not_in_channel: z.literal(true).exactOptional(), ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.leave method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
