import { initTRPC, TRPCError } from '@trpc/server'
import {
  ClearUnreadRequestSchema,
  DeleteConversationRequestSchema,
  SetUnreadRequestSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsClearUnread: t.procedure
    .input(ClearUnreadRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSetUnread: t.procedure
    .input(SetUnreadRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsDelete: t.procedure
    .input(DeleteConversationRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsActivate: t.procedure
    .input(DeleteConversationRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
