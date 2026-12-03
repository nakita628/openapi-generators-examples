import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.array(LegacyConversationSyncItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
