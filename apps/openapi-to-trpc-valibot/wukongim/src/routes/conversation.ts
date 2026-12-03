import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConversationListRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
  LegacyConversationSyncRequestSchema,
} from '../components'

const t = initTRPC.create()

export const conversationRouter = t.router({
  postConversationList: t.procedure
    .input(ConversationListRequestSchema)
    .output(ConversationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationSync: t.procedure
    .input(LegacyConversationSyncRequestSchema)
    .output(v.array(LegacyConversationSyncItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
