import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        results: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(v.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsByIds: t.procedure
    .input(v.object({ convIds: v.array(v.pipe(v.string(), v.maxCodePoints(2048))) }))
    .output(v.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsCommunity: t.procedure
    .input(
      v.object({
        sort: v.optional(
          v.picklist(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY']),
          'ALPHABETICALLY',
        ),
        order: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        includeOwn: v.optional(v.boolean(), false),
        startIndex: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(255)), 0),
        results: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(v.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunity: t.procedure.output(ConversationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConversationsCommunityConvId: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunityConvIdJoin: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsCommunityConvIdParticipants: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsCommunityConvIdParticipants: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participants: v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationdetails: t.procedure
    .input(v.object({ convIds: v.array(v.pipe(v.string(), v.maxCodePoints(2048))) }))
    .output(v.array(ConversationDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDirect: t.procedure
    .input(v.object({ participant: v.pipe(v.string(), v.maxCodePoints(2048)) }))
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
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsGroupConvIdParticipants: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsGroupConvIdParticipants: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participants: v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsLabelLabelId: t.procedure
    .input(
      v.object({
        labelId: v.pipe(v.string(), v.maxCodePoints(2048)),
        nextPagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageSize: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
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
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsModerateConvId: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsResolveinvitetoken: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsSearch: t.procedure
    .input(
      v.object({
        term: v.pipe(v.string(), v.maxCodePoints(2048)),
        includeItemIds: v.optional(v.boolean(), false),
        scope: v.optional(
          v.picklist([
            'FILES',
            'PEOPLE',
            'MEMBERS',
            'MESSAGES',
            'SENTBY',
            'ALL',
            'CONVERSATIONS',
            'LABEL',
            'FILTER',
          ]),
          'ALL',
        ),
      }),
    )
    .output(ConversationSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsUnmoderateConvId: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvId: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdArchive: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdArchive: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdConversationdetails: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdFavorite: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdFavorite: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdItems: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        results: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(v.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdLabel: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdLabelLabelId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        labelId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessages: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdMessagesFlag: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(ConversationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConvIdMessagesItemId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemIdFlag: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemIdFlag: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdMessagesItemIdLike: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdMessagesItemIdLike: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdModerators: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdModerators: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdParticipants: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        pageSize: v.pipe(v.number(), v.minValue(1), v.maxValue(25)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        type: v.optional(v.picklist(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT']), 'REGULAR'),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(ConversationParticipantsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConvIdPins: t.procedure
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(PinnedTopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConvIdPinsItemId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConvIdPinsItemId: t.procedure
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
