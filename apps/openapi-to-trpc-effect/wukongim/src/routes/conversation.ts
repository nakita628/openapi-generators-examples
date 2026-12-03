import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConversationListRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
  LegacyConversationSyncRequestSchema,
} from '../components'

const t = initTRPC.create()

export const conversationRouter = t.router({
  postConversationList: t.procedure
    .input(Schema.toStandardSchemaV1(ConversationListRequestSchema))
    .output(Schema.toStandardSchemaV1(ConversationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationSync: t.procedure
    .input(Schema.toStandardSchemaV1(LegacyConversationSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(LegacyConversationSyncItemSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
