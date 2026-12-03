import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BlockedKeySchema,
  BoardBackgroundSchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardStarsSchema,
  CardSchema,
  ChannelSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationChannelSettingsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PosStringOrNumberSchema,
  SavedSearchSchema,
  TokenSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersId: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        actions: v.optional(v.string()),
        boards: v.optional(v.string()),
        boardBackgrounds: v.optional(
          v.picklist(['all', 'custom', 'default', 'none', 'premium']),
          'none',
        ),
        boardsInvited: v.optional(
          v.picklist([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ]),
        ),
        boardsInvited_fields: v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
        boardStars: v.optional(v.boolean(), false),
        cards: v.optional(v.string(), 'none'),
        customBoardBackgrounds: v.optional(v.picklist(['all', 'none']), 'none'),
        customEmoji: v.optional(v.picklist(['all', 'none']), 'none'),
        customStickers: v.optional(v.picklist(['all', 'none']), 'none'),
        fields: v.optional(MemberFieldsSchema, 'all'),
        notifications: v.optional(v.string()),
        organizations: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'all'),
        organization_paid_account: v.optional(v.boolean(), false),
        organizationsInvited: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organizationsInvited_fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(v.boolean(), false),
        savedSearches: v.optional(v.boolean(), false),
        tokens: v.optional(v.picklist(['all', 'none']), 'none'),
      }),
    )
    .output(v.union([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fullName: v.optional(v.string()),
        initials: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4))),
        username: v.optional(v.string()),
        bio: v.optional(v.string()),
        avatarSource: v.optional(v.picklist(['gravatar', 'none', 'upload'])),
        'prefs/colorBlind': v.optional(v.boolean()),
        'prefs/locale': v.optional(v.string()),
        'prefs/minutesBetweenSummaries': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.union([MemberSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(v.union([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdActions: t.procedure
    .input(v.object({ id: TrelloIDSchema, filter: v.optional(v.string()) }))
    .output(v.array(v.union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgrounds: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
      }),
    )
    .output(v.array(v.union([BoardBackgroundSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdBoardBackgrounds: t.procedure
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
    .output(v.array(v.union([BoardBackgroundSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        fields: v.optional(
          v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']),
          'all',
        ),
      }),
    )
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
        tile: v.optional(v.boolean()),
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStars: t.procedure.input(v.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMembersIdBoardStars: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(v.array(BoardStarsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStarsIdStar: t.procedure
    .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .output(BoardStarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardStarsIdStar: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idStar: TrelloIDSchema,
        pos: v.optional(PosStringOrNumberSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardStarsIdStar: t.procedure
    .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoards: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
        lists: v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none'),
        organization: v.optional(v.boolean(), false),
        organization_fields: v.optional(OrganizationFieldsSchema, 'name,displayName'),
      }),
    )
    .output(v.array(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardsInvited: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(BoardFieldsSchema, 'all') }))
    .output(v.array(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCards: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
          'visible',
        ),
      }),
    )
    .output(v.array(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgrounds: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(BoardBackgroundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomBoardBackgrounds: t.procedure
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }))
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        idBackground: TrelloIDSchema,
        brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
        tile: v.optional(v.boolean()),
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmoji: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomEmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomEmoji: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        file: v.file(),
        name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
      }),
    )
    .output(CustomEmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmojiIdEmoji: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idEmoji: TrelloIDSchema,
        fields: v.optional(v.picklist(['name', 'url', 'all']), 'all'),
      }),
    )
    .output(CustomEmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickers: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomStickerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomStickers: t.procedure
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
    .output(CustomStickerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickersIdSticker: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: v.optional(v.picklist(['scaled', 'url', 'all']), 'all'),
      }),
    )
    .output(CustomStickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomStickersIdSticker: t.procedure
    .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotifications: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        entities: v.optional(v.boolean(), false),
        display: v.optional(v.boolean(), false),
        filter: v.optional(v.string(), 'all'),
        read_filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        memberCreator: v.optional(v.boolean(), true),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    )
    .output(v.array(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizations: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all'),
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizationsInvited: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(OrganizationFieldsSchema, 'all') }))
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearches: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(SavedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdSavedSearches: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.string(),
        query: v.string(),
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearchesIdSearch: t.procedure
    .input(v.object({ id: v.string(), idSearch: v.string() }))
    .output(SavedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdSavedSearchesIdSearch: t.procedure
    .input(
      v.object({
        id: v.string(),
        idSearch: v.string(),
        name: v.optional(v.string()),
        query: v.optional(v.string()),
        pos: v.optional(v.string()),
      }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdSavedSearchesIdSearch: t.procedure
    .input(v.object({ id: v.string(), idSearch: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdTokens: t.procedure
    .input(v.object({ id: TrelloIDSchema, webhooks: v.optional(v.boolean(), false) }))
    .output(v.array(TokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdAvatar: t.procedure
    .input(v.object({ id: v.string(), file: v.file() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdOneTimeMessagesDismissed: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettings: t.procedure
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]) }))
    .output(v.array(NotificationChannelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettings: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Blocked key or array of blocked keys.'),
        ),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }))
    .output(NotificationChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Singular key or array of notification keys'),
        ),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannelBlockedKeys: t.procedure
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
