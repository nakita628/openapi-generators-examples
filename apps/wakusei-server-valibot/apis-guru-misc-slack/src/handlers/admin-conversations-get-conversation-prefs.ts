import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsGetConversationPrefs = os
  .route({
    method: 'GET',
    path: '/admin.conversations.getConversationPrefs',
    tags: ['admin.conversations', 'admin'],
    description: 'Get conversation preferences for a public or private channel.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ channel_id: v.string() }))
  .output(
    v.pipe(
      v.strictObject({
        ok: DefsOkTrueSchema,
        prefs: v.optional(
          v.partial(
            v.object({
              can_thread: v.partial(
                v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
              ),
              who_can_post: v.partial(
                v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
              ),
            }),
          ),
        ),
      }),
      v.description('Schema for successful response of admin.conversations.getConversationPrefs'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
