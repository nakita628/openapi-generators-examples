import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsClose = os
  .route({
    method: 'POST',
    path: '/conversations.close',
    tags: ['conversations'],
    description: 'Closes a direct message or multi-person direct message.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        already_closed: z.boolean().exactOptional(),
        no_op: z.boolean().exactOptional(),
        ok: DefsOkTrueSchema,
      })
      .meta({ description: 'Schema for successful response conversations.close method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
