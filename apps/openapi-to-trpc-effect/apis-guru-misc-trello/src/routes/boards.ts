import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const boardsRouter = t.router({
  postBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idBoardSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the board to copy into the new board',
            }),
          ),
          idOrganization: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id or name of the organization to add the board to.',
            }),
          ),
          keepFromSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'Components of the source board to copy.' }),
          ),
          'labelNames/blue': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/green': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/orange': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/purple': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/red': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/yellow': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          powerUps: Schema.optionalKey(
            Schema.String.annotate({
              description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
            }),
          ),
          'prefs/background': Schema.optionalKey(
            Schema.String.annotate({
              description: 'A standard background name, or the id of a custom background',
            }),
          ),
          'prefs/calendarFeedEnabled': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/cardAging': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: pirate or regular' }),
          ),
          'prefs/cardCovers': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/comments': Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          'prefs/invitations': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admins or members' }),
          ),
          'prefs/permissionLevel': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: org, private or public' }),
          ),
          'prefs/selfJoin': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/voting': Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          prefs_background: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          prefs_cardAging: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: pirate or regular' }),
          ),
          prefs_cardCovers: Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          prefs_comments: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          prefs_invitations: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admins or members' }),
          ),
          prefs_permissionLevel: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: org, private or public' }),
          ),
          prefs_selfJoin: Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          prefs_voting: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          actions_since: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          action_member: Schema.optionalKey(Schema.String),
          action_member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          action_memberCreator: Schema.optionalKey(Schema.String),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          card_attachments: Schema.optionalKey(Schema.String),
          card_attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          card_checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_stickers: Schema.optionalKey(Schema.String),
          boardStars: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          labels: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          label_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          labels_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          list_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          memberships_member: Schema.optionalKey(Schema.String),
          memberships_member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          members: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, initials, fullName, username and confirmed'),
            ),
          ),
          membersInvited: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          membersInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name and displayName')),
          ),
          organization_memberships: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          myPrefs: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
              ),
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
  putBoardsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idBoardSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the board to copy into the new board',
            }),
          ),
          idOrganization: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id or name of the organization to add the board to.',
            }),
          ),
          keepFromSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'Components of the source board to copy.' }),
          ),
          'labelNames/blue': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/green': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/orange': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/purple': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/red': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'labelNames/yellow': Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          powerUps: Schema.optionalKey(
            Schema.String.annotate({
              description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
            }),
          ),
          'prefs/background': Schema.optionalKey(
            Schema.String.annotate({
              description: 'A standard background name, or the id of a custom background',
            }),
          ),
          'prefs/calendarFeedEnabled': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/cardAging': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: pirate or regular' }),
          ),
          'prefs/cardCovers': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/comments': Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          'prefs/invitations': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admins or members' }),
          ),
          'prefs/permissionLevel': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: org, private or public' }),
          ),
          'prefs/selfJoin': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/voting': Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          prefs_background: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          prefs_cardAging: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: pirate or regular' }),
          ),
          prefs_cardCovers: Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          prefs_comments: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          prefs_invitations: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admins or members' }),
          ),
          prefs_permissionLevel: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: org, private or public' }),
          ),
          prefs_selfJoin: Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          prefs_voting: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  getBoardsIdBoardBoardStars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('mine'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardCalendarKeyGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  getBoardsIdBoardCardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCardsIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idCard: Schema.String,
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checkItemState_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          labels: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, nameData, pos and state')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardClosed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardDesc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  postBoardsIdBoardEmailKeyGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardIdOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesBlue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesGreen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesOrange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesPurple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesRed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  putBoardsIdBoardLabelNamesYellow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  getBoardsIdBoardLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idLabel: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('open'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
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
  getBoardsIdBoardListsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardMarkAsViewed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          activity: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersIdMemberCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idMember: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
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
  getBoardsIdBoardMembersInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersInvitedField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idMembership: Schema.String,
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          idMembership: Schema.String,
          key: Schema.String,
          token: Schema.String,
          member_fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMyPrefs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsEmailPosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: bottom or top' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsIdEmailList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowListGuide: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarBoardActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
  getBoardsIdBoardOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardOrganizationField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPowerUps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: calendar, cardAging, recap or voting' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPowerUpsPowerUp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          powerUp: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsBackground: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A standard background name, or the id of a custom background',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCalendarFeedEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardAging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: pirate or regular' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardCovers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admins or members' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsPermissionLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: private or public' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsSelfJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsVoting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of: disabled, members, observers, org or public',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardSubscribed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idBoard: Schema.String,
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
