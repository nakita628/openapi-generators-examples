import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsArchive = os
  .route({
    method: 'POST',
    path: '/conversations.archive',
    tags: ['conversations'],
    description: 'Archives a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response conversations.archive method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
