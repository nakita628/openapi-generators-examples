import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationMessagesSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), conversation_id: v.number() }))
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
