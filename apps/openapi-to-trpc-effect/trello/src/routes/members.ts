import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          actions: Schema.optionalKey(Schema.String),
          boards: Schema.optionalKey(Schema.String),
          boardBackgrounds: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          boardsInvited: Schema.optionalKey(
            Schema.Literals([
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
          boardsInvited_fields: BoardFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('name,closed,idOrganization,pinned')),
          ),
          boardStars: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          customBoardBackgrounds: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          customEmoji: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          customStickers: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          fields: MemberFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          notifications: Schema.optionalKey(Schema.String),
          organizations: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          organization_paid_account: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          organizationsInvited: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          organizationsInvited_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          paid_account: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          savedSearches: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tokens: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fullName: Schema.optionalKey(Schema.String),
          initials: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4, {
                expected: 'a string of at most 4 characters',
              }),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          bio: Schema.optionalKey(Schema.String),
          avatarSource: Schema.optionalKey(Schema.Literals(['gravatar', 'none', 'upload'])),
          'prefs/colorBlind': Schema.optionalKey(Schema.Boolean),
          'prefs/locale': Schema.optionalKey(Schema.String),
          'prefs/minutesBetweenSummaries': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, filter: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MemberSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, file: Schema.instanceOf(File) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idBackground: TrelloIDSchema,
          fields: Schema.Literals(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardBackgroundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idBackground: TrelloIDSchema,
          brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
          tile: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardBackgroundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStars: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdBoardStars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBoard: TrelloIDSchema,
          pos: PosStringOrNumberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoardStarsSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStarsIdStar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(BoardStarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardStarsIdStar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idStar: TrelloIDSchema,
          pos: Schema.optionalKey(PosStringOrNumberSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardStarsIdStar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals([
            'all',
            'closed',
            'members',
            'open',
            'organization',
            'public',
            'starred',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          lists: Schema.Literals(['all', 'closed', 'none', 'open']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          organization: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('name,displayName')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardsInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BoardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals([
            'all',
            'closed',
            'complete',
            'incomplete',
            'none',
            'open',
            'visible',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('visible'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgrounds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BoardBackgroundSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, file: Schema.instanceOf(File) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardBackgroundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardBackgroundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
          brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
          tile: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardBackgroundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          idBackground: TrelloIDSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmoji: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomEmojiSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          file: Schema.instanceOf(File),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomEmojiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmojiIdEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idEmoji: TrelloIDSchema,
          fields: Schema.Literals(['name', 'url', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomEmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomStickerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, file: Schema.instanceOf(File) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomStickerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idSticker: TrelloIDSchema,
          fields: Schema.Literals(['scaled', 'url', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomStickerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomStickersIdSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          entities: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          display: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          read_filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          memberCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('avatarHash,fullName,initials,username')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          paid_account: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizationsInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SavedSearchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdSavedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.String,
          query: Schema.String,
          pos: PosStringOrNumberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearchesIdSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })))
    .output(Schema.toStandardSchemaV1(SavedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdSavedSearchesIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          idSearch: Schema.String,
          name: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          pos: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdSavedSearchesIdSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          webhooks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, file: Schema.instanceOf(File) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdOneTimeMessagesDismissed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationChannelSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
          blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
            description: 'Blocked key or array of blocked keys.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
          blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
            description: 'Singular key or array of notification keys',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannelBlockedKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([TrelloIDSchema, Schema.String]),
          channel: ChannelSchema,
          blockedKeys: BlockedKeySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
