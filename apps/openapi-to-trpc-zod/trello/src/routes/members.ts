import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        actions: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        boardBackgrounds: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('none')
          .exactOptional(),
        boardsInvited: z
          .enum([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ])
          .exactOptional(),
        boardsInvited_fields: BoardFieldsSchema.default(
          'name,closed,idOrganization,pinned',
        ).exactOptional(),
        boardStars: z.boolean().default(false).exactOptional(),
        cards: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
        customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
        customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
        fields: MemberFieldsSchema.default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        organization_paid_account: z.boolean().default(false).exactOptional(),
        organizationsInvited: z
          .enum(['all', 'members', 'none', 'public'])
          .default('none')
          .exactOptional(),
        organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.boolean().default(false).exactOptional(),
        savedSearches: z.boolean().default(false).exactOptional(),
        tokens: z.enum(['all', 'none']).default('none').exactOptional(),
      }),
    )
    .output(z.xor([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fullName: z.string().exactOptional(),
        initials: z.string().min(1).max(4).exactOptional(),
        username: z.string().exactOptional(),
        bio: z.string().exactOptional(),
        avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
        'prefs/colorBlind': z.boolean().exactOptional(),
        'prefs/locale': z.string().exactOptional(),
        'prefs/minutesBetweenSummaries': z.int32().exactOptional(),
      }),
    )
    .output(z.xor([MemberSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(z.xor([MemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdActions: t.procedure
    .input(z.object({ id: TrelloIDSchema, filter: z.string().exactOptional() }))
    .output(z.array(z.xor([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgrounds: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('all')
          .exactOptional(),
      }),
    )
    .output(z.array(z.xor([BoardBackgroundSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdBoardBackgrounds: t.procedure
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
    .output(z.array(z.xor([BoardBackgroundSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        fields: z
          .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
          .default('all')
          .exactOptional(),
      }),
    )
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.boolean().exactOptional(),
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStars: t.procedure.input(z.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMembersIdBoardStars: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(z.array(BoardStarsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStarsIdStar: t.procedure
    .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .output(BoardStarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardStarsIdStar: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idStar: TrelloIDSchema,
        pos: PosStringOrNumberSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardStarsIdStar: t.procedure
    .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoards: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
        lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
        organization: z.boolean().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
      }),
    )
    .output(z.array(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardsInvited: t.procedure
    .input(
      z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.array(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCards: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
          .default('visible')
          .exactOptional(),
      }),
    )
    .output(z.array(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgrounds: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(BoardBackgroundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomBoardBackgrounds: t.procedure
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(z.object({ id: z.xor([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }))
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        idBackground: TrelloIDSchema,
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.boolean().exactOptional(),
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(z.object({ id: z.xor([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmoji: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomEmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomEmoji: t.procedure
    .input(z.object({ id: TrelloIDSchema, file: z.file(), name: z.string().min(2).max(64) }))
    .output(CustomEmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmojiIdEmoji: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idEmoji: TrelloIDSchema,
        fields: z.enum(['name', 'url', 'all']).default('all').exactOptional(),
      }),
    )
    .output(CustomEmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickers: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomStickerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomStickers: t.procedure
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
    .output(CustomStickerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickersIdSticker: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional(),
      }),
    )
    .output(CustomStickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomStickersIdSticker: t.procedure
    .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotifications: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        entities: z.boolean().default(false).exactOptional(),
        display: z.boolean().default(false).exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.int32().default(50).exactOptional(),
        page: z.int32().default(0).exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        memberCreator: z.boolean().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    )
    .output(z.array(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizations: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizationsInvited: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearches: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(SavedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdSavedSearches: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string(),
        query: z.string(),
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearchesIdSearch: t.procedure
    .input(z.object({ id: z.string(), idSearch: z.string() }))
    .output(SavedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdSavedSearchesIdSearch: t.procedure
    .input(
      z.object({
        id: z.string(),
        idSearch: z.string(),
        name: z.string().exactOptional(),
        query: z.string().exactOptional(),
        pos: z.string().exactOptional(),
      }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdSavedSearchesIdSearch: t.procedure
    .input(z.object({ id: z.string(), idSearch: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdTokens: t.procedure
    .input(z.object({ id: TrelloIDSchema, webhooks: z.boolean().default(false).exactOptional() }))
    .output(z.array(TokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdAvatar: t.procedure
    .input(z.object({ id: z.string(), file: z.file() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdOneTimeMessagesDismissed: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettings: t.procedure
    .input(z.object({ id: z.xor([TrelloIDSchema, z.string()]) }))
    .output(z.array(NotificationChannelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettings: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Blocked key or array of blocked keys.' }),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(z.object({ id: z.xor([TrelloIDSchema, z.string()]), channel: ChannelSchema }))
    .output(NotificationChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Singular key or array of notification keys' }),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannelBlockedKeys: t.procedure
    .input(
      z.object({
        id: z.xor([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
