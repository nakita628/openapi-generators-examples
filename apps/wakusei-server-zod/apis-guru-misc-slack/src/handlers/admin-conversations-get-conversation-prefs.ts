import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsGetConversationPrefs = os
  .route({
    method: 'GET',
    path: '/admin.conversations.getConversationPrefs',
    tags: ['admin.conversations', 'admin'],
    description: 'Get conversation preferences for a public or private channel.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ channel_id: z.string() }))
  .output(
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        prefs: z
          .object({
            can_thread: z
              .object({
                type: z.array(z.string()).exactOptional(),
                user: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            who_can_post: z
              .object({
                type: z.array(z.string()).exactOptional(),
                user: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
        description: 'Schema for successful response of admin.conversations.getConversationPrefs',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
