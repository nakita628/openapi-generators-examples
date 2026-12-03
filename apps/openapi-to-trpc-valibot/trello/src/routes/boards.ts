import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.picklist(['admins', 'all', 'none', 'normal']), 'all'),
        activity: v.optional(v.boolean(), false),
        orgMemberType: v.optional(v.boolean(), false),
        member: v.optional(v.boolean(), false),
        member_fields: v.optional(MemberFieldsSchema, 'fullname,username'),
      }),
    )
    .output(MembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        actions: v.optional(v.string(), 'all'),
        boardStars: v.optional(v.string(), 'none'),
        cards: v.optional(v.string(), 'none'),
        card_pluginData: v.optional(v.boolean(), false),
        checklists: v.optional(v.string(), 'none'),
        customFields: v.optional(v.boolean(), false),
        fields: v.optional(
          v.string(),
          'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
        ),
        labels: v.optional(v.string()),
        lists: v.optional(v.string(), 'open'),
        members: v.optional(v.string(), 'none'),
        memberships: v.optional(v.string(), 'none'),
        pluginData: v.optional(v.boolean(), false),
        organization: v.optional(v.boolean(), false),
        organization_pluginData: v.optional(v.boolean(), false),
        myPrefs: v.optional(v.boolean(), false),
        tags: v.optional(v.boolean(), false),
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        desc: v.optional(v.string()),
        closed: v.optional(v.boolean()),
        subscribed: v.optional(TrelloIDSchema),
        idOrganization: v.optional(v.string()),
        'prefs/permissionLevel': v.optional(v.string()),
        'prefs/selfJoin': v.optional(v.boolean()),
        'prefs/cardCovers': v.optional(v.boolean()),
        'prefs/hideVotes': v.optional(v.boolean()),
        'prefs/invitations': v.optional(v.string()),
        'prefs/voting': v.optional(v.string()),
        'prefs/comments': v.optional(v.string()),
        'prefs/background': v.optional(v.string()),
        'prefs/cardAging': v.optional(v.string()),
        'prefs/calendarFeedEnabled': v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdField: t.procedure.input(v.object({ id: v.string(), field: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsBoardIdActions: t.procedure
    .input(
      v.object({
        boardId: v.string(),
        fields: v.optional(ActionSchema),
        filter: v.optional(v.string()),
        format: v.optional(v.string(), 'list'),
        idModels: v.optional(v.string()),
        limit: v.optional(v.number(), 50),
        member: v.optional(v.boolean(), true),
        member_fields: v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
        memberCreator: v.optional(v.boolean(), true),
        memberCreator_fields: v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
        page: v.optional(v.number(), 0),
        reactions: v.optional(v.boolean()),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdBoardStars: t.procedure
    .input(v.object({ boardId: v.string(), filter: v.optional(v.string(), 'mine') }))
    .output(v.array(v.union([BoardStarsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdChecklists: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCards: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCardsFilter: t.procedure
    .input(
      v.object({
        id: v.string(),
        filter: v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCustomFields: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLabels: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(LabelSchema),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(1000),
          ),
          50,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLabels: t.procedure
    .input(v.object({ id: v.string(), name: v.string(), color: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLists: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        cards: v.optional(ViewFilterSchema),
        card_fields: v.optional(v.string(), 'all'),
        filter: v.optional(ViewFilterSchema),
        fields: v.optional(v.string(), 'all'),
      }),
    )
    .output(v.array(TrelloListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLists: t.procedure
    .input(v.object({ id: TrelloIDSchema, name: v.string(), pos: v.optional(v.string(), 'top') }))
    .output(TrelloListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdListsFilter: t.procedure
    .input(v.object({ id: TrelloIDSchema, filter: ViewFilterSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdMembers: t.procedure.input(v.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBoardsIdMembers: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        email: v.pipe(v.string(), v.email()),
        type: v.optional(v.picklist(['admin', 'normal', 'observer']), 'normal'),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembersIdMember: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        type: v.picklist(['admin', 'normal', 'observer']),
        allowBillableGuest: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdMembersIdMember: t.procedure
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembershipsIdMembership: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        type: v.picklist(['admin', 'normal', 'observer']),
        member_fields: v.optional(
          v.picklist([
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsEmailPosition: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.picklist(['bottom', 'top']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsIdEmailList: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebar: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarActivity: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarBoardActions: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarMembers: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        defaultLabels: v.optional(v.boolean(), true),
        defaultLists: v.optional(v.boolean(), true),
        desc: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        idOrganization: v.optional(TrelloIDSchema),
        idBoardSource: v.optional(TrelloIDSchema),
        keepFromSource: v.optional(v.picklist(['cards', 'none']), 'none'),
        powerUps: v.optional(v.picklist(['all', 'calendar', 'cardAging', 'recap', 'voting'])),
        prefs_permissionLevel: v.optional(v.picklist(['org', 'private', 'public']), 'private'),
        prefs_voting: v.optional(
          v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
          'disabled',
        ),
        prefs_comments: v.optional(
          v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
          'members',
        ),
        prefs_invitations: v.optional(v.picklist(['members', 'admins']), 'members'),
        prefs_selfJoin: v.optional(v.boolean(), true),
        prefs_cardCovers: v.optional(v.boolean(), true),
        prefs_background: v.optional(
          v.picklist(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey']),
          'blue',
        ),
        prefs_cardAging: v.optional(v.picklist(['pirate', 'regular']), 'regular'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdCalendarKeyGenerate: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdEmailKeyGenerate: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBoardsIdIdTags: t.procedure
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdMarkAsViewed: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdBoardPlugins: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPlugins: t.procedure
    .input(v.object({ id: TrelloIDSchema, idPlugin: v.optional(TrelloIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPluginsIdPlugin: t.procedure
    .input(v.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdPlugins: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.picklist(['enabled', 'available']), 'enabled'),
      }),
    )
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdExports: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        attachments: v.optional(v.boolean(), false),
        attachment_age: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(3650)), 0),
      }),
    )
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExport: t.procedure
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdExportsIdExport: t.procedure
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExportDownload: t.procedure
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsMostRecent: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
