import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          action_since: Schema.optionalKey(Schema.String),
          action_before: Schema.optionalKey(Schema.String),
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          card_members: Schema.optionalKey(Schema.String),
          card_member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          card_attachments: Schema.optionalKey(Schema.String),
          card_attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('url and previews')),
          ),
          card_stickers: Schema.optionalKey(Schema.String),
          boards: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, closed, idOrganization and pinned')),
          ),
          board_actions: Schema.optionalKey(Schema.String),
          board_actions_entities: Schema.optionalKey(Schema.String),
          board_actions_display: Schema.optionalKey(Schema.String),
          board_actions_format: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('list')),
          ),
          board_actions_since: Schema.optionalKey(Schema.String),
          board_actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          board_action_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          board_lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          board_memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          board_organization: Schema.optionalKey(Schema.String),
          board_organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name and displayName')),
          ),
          boardsInvited: Schema.optionalKey(Schema.String),
          boardsInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, closed, idOrganization and pinned')),
          ),
          boardStars: Schema.optionalKey(Schema.String),
          savedSearches: Schema.optionalKey(Schema.String),
          organizations: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          organization_paid_account: Schema.optionalKey(Schema.String),
          organizationsInvited: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          organizationsInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          notifications: Schema.optionalKey(Schema.String),
          notifications_entities: Schema.optionalKey(Schema.String),
          notifications_display: Schema.optionalKey(Schema.String),
          notifications_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          notification_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          notification_memberCreator: Schema.optionalKey(Schema.String),
          notification_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          notification_before: Schema.optionalKey(Schema.String),
          notification_since: Schema.optionalKey(Schema.String),
          tokens: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          paid_account: Schema.optionalKey(Schema.String),
          boardBackgrounds: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          customBoardBackgrounds: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          customStickers: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          customEmoji: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          avatarSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: gravatar, none or upload' }),
          ),
          bio: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          initials: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
            }),
          ),
          'prefs/colorBlind': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/locale': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 255' }),
          ),
          'prefs/minutesBetweenSummaries': Schema.optionalKey(
            Schema.String.annotate({ description: '-1 (disabled), 1 or 60' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberAvatarSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: gravatar, none or upload' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          brightness: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
          ),
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          key: Schema.String,
          token: Schema.String,
          brightness: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
          ),
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardStars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the board to star' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardStar: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardStar: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the board to star' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardStar: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardStar: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardStar: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          actions_format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          actions_since: Schema.optionalKey(Schema.String),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name and displayName')),
          ),
          lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvitedField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          stickers: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          brightness: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
          ),
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          key: Schema.String,
          token: Schema.String,
          brightness: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
          ),
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idBoardBackground: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 2 to 64' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmojiIdCustomEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idCustomEmoji: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomStickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idCustomSticker: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idCustomSticker: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          tags: Schema.String,
          ixLastUpdate: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberInitials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          read_filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotificationsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberOneTimeMessagesDismissed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of message dismissed' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          paid_account: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvitedField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsColorBlind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 255' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsMinutesBetweenSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: '-1 (disabled), 1 or 60' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberSavedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A non-empty string with at least one non-space character',
            }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A non-empty string with at least one non-space character',
            }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A non-empty string with at least one non-space character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          idSavedSearch: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idMember: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
