import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversationMessagesSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.number() }))
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
