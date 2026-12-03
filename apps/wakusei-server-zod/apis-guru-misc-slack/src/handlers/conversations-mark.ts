import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsMark = os
  .route({
    method: 'POST',
    path: '/conversations.mark',
    tags: ['conversations'],
    description: 'Sets the read cursor in a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response conversations.mark method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
