import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActionSchema,
  BoardSchema,
  BoardStarsSchema,
  CustomFieldSchema,
  ExportSchema,
  LabelSchema,
  MemberFieldsSchema,
  MembershipsSchema,
  PluginSchema,
  TrelloIDSchema,
  TrelloListSchema,
  ViewFilterSchema,
} from '../components'

const t = initTRPC.create()

export const boardsRouter = t.router({
  getBoardsIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['admins', 'all', 'none', 'normal']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          activity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          orgMemberType: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          member_fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullname,username')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          actions: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          boardStars: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_pluginData: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          customFields: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
              ),
            ),
          ),
          labels: Schema.optionalKey(Schema.String),
          lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('open'))),
          members: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          pluginData: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          organization: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          organization_pluginData: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          myPrefs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(Schema.Boolean),
          subscribed: Schema.optionalKey(TrelloIDSchema),
          idOrganization: Schema.optionalKey(Schema.String),
          'prefs/permissionLevel': Schema.optionalKey(Schema.String),
          'prefs/selfJoin': Schema.optionalKey(Schema.Boolean),
          'prefs/cardCovers': Schema.optionalKey(Schema.Boolean),
          'prefs/hideVotes': Schema.optionalKey(Schema.Boolean),
          'prefs/invitations': Schema.optionalKey(Schema.String),
          'prefs/voting': Schema.optionalKey(Schema.String),
          'prefs/comments': Schema.optionalKey(Schema.String),
          'prefs/background': Schema.optionalKey(Schema.String),
          'prefs/cardAging': Schema.optionalKey(Schema.String),
          'prefs/calendarFeedEnabled': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdField: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, field: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          boardId: Schema.String,
          fields: Schema.optionalKey(ActionSchema),
          filter: Schema.optionalKey(Schema.String),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          idModels: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
              ),
            ),
          ),
          memberCreator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
              ),
            ),
          ),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          reactions: Schema.optionalKey(Schema.Boolean),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdBoardStars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          boardId: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('mine'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardStarsSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdChecklists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          filter: Schema.Literals([
            'all',
            'closed',
            'complete',
            'incomplete',
            'none',
            'open',
            'visible',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFieldSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.optionalKey(LabelSchema),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, name: Schema.String, color: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          cards: Schema.optionalKey(ViewFilterSchema),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.optionalKey(ViewFilterSchema),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrelloListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.String,
          pos: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('top'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrelloListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdListsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, filter: ViewFilterSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          type: Schema.Literals(['admin', 'normal', 'observer']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMember: TrelloIDSchema,
          type: Schema.Literals(['admin', 'normal', 'observer']),
          allowBillableGuest: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMembership: TrelloIDSchema,
          type: Schema.Literals(['admin', 'normal', 'observer']),
          member_fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'avatarHash',
              'bio',
              'bioData',
              'confirmed',
              'fullName',
              'idPremOrgsAdmin',
              'initials',
              'memberType',
              'products',
              'status',
              'url',
              'username',
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsEmailPosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, value: Schema.Literals(['bottom', 'top']) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsIdEmailList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarActivity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarBoardActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          defaultLabels: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          defaultLists: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          desc: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          idOrganization: Schema.optionalKey(TrelloIDSchema),
          idBoardSource: Schema.optionalKey(TrelloIDSchema),
          keepFromSource: Schema.Literals(['cards', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          powerUps: Schema.optionalKey(
            Schema.Literals(['all', 'calendar', 'cardAging', 'recap', 'voting']),
          ),
          prefs_permissionLevel: Schema.Literals(['org', 'private', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('private')),
          ),
          prefs_voting: Schema.Literals(['disabled', 'members', 'observers', 'org', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          prefs_comments: Schema.Literals([
            'disabled',
            'members',
            'observers',
            'org',
            'public',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('members'))),
          prefs_invitations: Schema.Literals(['members', 'admins']).pipe(
            Schema.withDecodingDefault(Effect.succeed('members')),
          ),
          prefs_selfJoin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          prefs_cardCovers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          prefs_background: Schema.Literals([
            'blue',
            'orange',
            'green',
            'red',
            'purple',
            'pink',
            'lime',
            'sky',
            'grey',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('blue'))),
          prefs_cardAging: Schema.Literals(['pirate', 'regular']).pipe(
            Schema.withDecodingDefault(Effect.succeed('regular')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdCalendarKeyGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdEmailKeyGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdMarkAsViewed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardPlugins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PluginSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idPlugin: Schema.optionalKey(TrelloIDSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPluginsIdPlugin: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdPlugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['enabled', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('enabled')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          attachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          attachment_age: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(3650),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    )
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdExportsIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExportDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsMostRecent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
