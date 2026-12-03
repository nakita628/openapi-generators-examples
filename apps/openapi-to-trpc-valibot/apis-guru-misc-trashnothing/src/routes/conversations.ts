import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversationSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      v.object({
        category: v.optional(v.string(), 'inbox'),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        num_messages: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)),
          10,
        ),
        include_num_unread: v.optional(v.pipe(v.number(), v.integer()), 0),
        device_pixel_ratio: v.optional(v.number(), 1),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversations: v.array(ConversationSchema),
          num_unread: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
            ),
          ),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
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
      v.object({
        search: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        device_pixel_ratio: v.optional(v.number(), 1),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversations: v.array(ConversationSchema),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(v.object({ conversation_id: v.string(), message_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdArchive: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdBlock: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMarkRead: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        device_pixel_ratio: v.optional(v.number(), 1),
        include_conversation: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation: ConversationSchema,
          messages: v.array(MessageSchema),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReport: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnarchive: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnblock: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
