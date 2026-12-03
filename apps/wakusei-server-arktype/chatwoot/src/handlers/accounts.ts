import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(ConversationMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
