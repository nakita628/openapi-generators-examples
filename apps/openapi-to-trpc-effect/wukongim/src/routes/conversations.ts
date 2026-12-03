import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClearUnreadRequestSchema,
  DeleteConversationRequestSchema,
  SetUnreadRequestSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsClearUnread: t.procedure
    .input(Schema.toStandardSchemaV1(ClearUnreadRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSetUnread: t.procedure
    .input(Schema.toStandardSchemaV1(SetUnreadRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsActivate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
