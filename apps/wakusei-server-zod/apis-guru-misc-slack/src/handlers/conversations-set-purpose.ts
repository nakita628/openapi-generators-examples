import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsSetPurpose = os
  .route({
    method: 'POST',
    path: '/conversations.setPurpose',
    tags: ['conversations'],
    description: 'Sets the purpose for a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.setPurpose method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
