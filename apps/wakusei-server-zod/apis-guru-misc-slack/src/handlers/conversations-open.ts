import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postConversationsOpen = os
  .route({
    method: 'POST',
    path: '/conversations.open',
    tags: ['conversations'],
    description: 'Opens or resumes a direct message or multi-person direct message.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        already_open: z.boolean().exactOptional(),
        channel: z.any(),
        no_op: z.boolean().exactOptional(),
        ok: DefsOkTrueSchema,
      })
      .meta({
        description:
          'Schema for successful response from conversations.open method when opening channels, ims, mpims',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
