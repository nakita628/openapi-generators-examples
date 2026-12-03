import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConversationMessagesSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationMessagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
