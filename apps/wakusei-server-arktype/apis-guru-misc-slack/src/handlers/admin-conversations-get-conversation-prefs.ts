import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsGetConversationPrefs = os
  .route({
    method: 'GET',
    path: '/admin.conversations.getConversationPrefs',
    tags: ['admin.conversations', 'admin'],
    description: 'Get conversation preferences for a public or private channel.',
    successDescription: 'Typical success response',
  })
  .input(type({ channel_id: type('string') }))
  .output(
    type({
      ok: DefsOkTrueSchema,
      'prefs?': type({
        'can_thread?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
        'who_can_post?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
      }),
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.getConversationPrefs'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
