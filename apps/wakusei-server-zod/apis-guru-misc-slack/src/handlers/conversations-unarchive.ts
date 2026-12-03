import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsUnarchive = os
  .route({
    method: 'POST',
    path: '/conversations.unarchive',
    tags: ['conversations'],
    description: 'Reverses conversation archival.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from conversations.unarchive method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
