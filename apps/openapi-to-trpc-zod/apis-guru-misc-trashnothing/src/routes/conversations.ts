import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversationSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      z.object({
        category: z.string().default('inbox').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(30).default(10).exactOptional(),
        num_messages: z.int().min(0).max(30).default(10).exactOptional(),
        include_num_unread: z.int().default(0).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        conversations: z.array(ConversationSchema).exactOptional(),
        num_unread: z
          .int()
          .meta({
            description:
              'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
          })
          .exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsArchiveAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConversationsMarkAllRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConversationsSearch: t.procedure
    .input(
      z.object({
        search: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(30).default(10).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        conversations: z.array(ConversationSchema).exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(z.object({ conversation_id: z.string(), message_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdArchive: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdBlock: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMarkRead: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(30).default(10).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
        include_conversation: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        conversation: ConversationSchema.exactOptional(),
        messages: z.array(MessageSchema).exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReport: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnarchive: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnblock: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
