import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantsListSchema,
  ConversationSchema,
  ConversationSearchResultSchema,
  ConversationsPageSchema,
  LabelSchema,
  PinnedTopicSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      z.object({
        modTime: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
        results: z.number().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(z.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsByIds: t.procedure
    .input(z.object({ convIds: z.array(z.string().max(2048)) }))
    .output(z.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCommunity: t.procedure
    .input(
      z.object({
        sort: z
          .enum(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY'])
          .default('ALPHABETICALLY')
          .exactOptional(),
        order: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING').exactOptional(),
        includeOwn: z.boolean().default(false).exactOptional(),
        startIndex: z.number().min(0).max(255).default(0).exactOptional(),
        results: z.number().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(z.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunity: t.procedure.output(ConversationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConversationsCommunityConvId: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunityConvIdJoin: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunityConvIdParticipants: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCommunityConvIdParticipants: t.procedure
    .input(z.object({ convId: z.string().max(2048), participants: z.array(z.string().max(6500)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationdetails: t.procedure
    .input(z.object({ convIds: z.array(z.string().max(2048)) }))
    .output(z.array(ConversationDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDirect: t.procedure
    .input(z.object({ participant: z.string().max(2048) }))
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsDirect: t.procedure.output(ConversationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConversationsFavorite: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConversationsGroup: t.procedure.output(ConversationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConversationsGroupConvId: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsGroupConvIdParticipants: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsGroupConvIdParticipants: t.procedure
    .input(z.object({ convId: z.string().max(2048), participants: z.array(z.string().max(6500)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsLabelLabelId: t.procedure
    .input(
      z.object({
        labelId: z.string().max(2048),
        nextPagePointer: z.string().max(2048).exactOptional(),
        pageSize: z.number().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(ConversationsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsMessagesFlag: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConversationsMessagesItemId: t.procedure
    .input(z.object({ itemId: z.string().max(2048) }))
    .output(ConversationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsModerateConvId: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsResolveinvitetoken: t.procedure
    .input(z.object({ token: z.string().max(2048) }))
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsSearch: t.procedure
    .input(
      z.object({
        term: z.string().max(2048),
        includeItemIds: z.boolean().default(false).exactOptional(),
        scope: z
          .enum([
            'FILES',
            'PEOPLE',
            'MEMBERS',
            'MESSAGES',
            'SENTBY',
            'ALL',
            'CONVERSATIONS',
            'LABEL',
            'FILTER',
          ])
          .default('ALL')
          .exactOptional(),
      }),
    )
    .output(ConversationSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsUnmoderateConvId: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvId: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdArchive: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdArchive: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdConversationdetails: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdFavorite: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdFavorite: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdItems: t.procedure
    .input(
      z.object({
        convId: z.string().max(2048),
        modTime: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
        results: z.number().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(z.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdLabel: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdLabelLabelId: t.procedure
    .input(z.object({ convId: z.string().max(2048), labelId: z.string().max(2048) }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessages: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdMessagesFlag: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(z.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConvIdMessagesItemId: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemId: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemId: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemIdFlag: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemIdFlag: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemIdLike: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemIdLike: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdModerators: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdModerators: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdParticipants: t.procedure
    .input(
      z.object({
        convId: z.string().max(2048),
        pageSize: z.number().min(1).max(25),
        name: z.string().max(2048).exactOptional(),
        type: z
          .enum(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT'])
          .default('REGULAR')
          .exactOptional(),
        searchPointer: z.string().max(2048).exactOptional(),
      }),
    )
    .output(z.array(ConversationParticipantsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdPins: t.procedure
    .input(z.object({ convId: z.string().max(2048) }))
    .output(z.array(PinnedTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdPinsItemId: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdPinsItemId: t.procedure
    .input(z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
