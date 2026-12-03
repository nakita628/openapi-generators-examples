import { os } from '@orpc/server'
import * as z from 'zod'
import { ConversationMessagesSchema } from '../components'

export const getAccountsAccountIdConversationsConversationIdMessages = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/conversations/{conversation_id}/messages',
    tags: ['Conversation'],
    summary: 'Get messages from a conversation',
    description: 'Returns all messages from a specific conversation',
    successDescription: 'Success',
  })
  .input(
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(ConversationMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
