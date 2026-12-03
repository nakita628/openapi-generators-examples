import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(ConversationMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
