import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['admins', 'all', 'none', 'normal']).default('all').exactOptional(),
        activity: z.boolean().default(false).exactOptional(),
        orgMemberType: z.boolean().default(false).exactOptional(),
        member: z.boolean().default(false).exactOptional(),
        member_fields: MemberFieldsSchema.default('fullname,username').exactOptional(),
      }),
    )
    .output(MembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        actions: z.string().default('all').exactOptional(),
        boardStars: z.string().default('none').exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_pluginData: z.boolean().default(false).exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        customFields: z.boolean().default(false).exactOptional(),
        fields: z
          .string()
          .default('name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames')
          .exactOptional(),
        labels: z.string().exactOptional(),
        lists: z.string().default('open').exactOptional(),
        members: z.string().default('none').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        pluginData: z.boolean().default(false).exactOptional(),
        organization: z.boolean().default(false).exactOptional(),
        organization_pluginData: z.boolean().default(false).exactOptional(),
        myPrefs: z.boolean().default(false).exactOptional(),
        tags: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        closed: z.boolean().exactOptional(),
        subscribed: TrelloIDSchema.exactOptional(),
        idOrganization: z.string().exactOptional(),
        'prefs/permissionLevel': z.string().exactOptional(),
        'prefs/selfJoin': z.boolean().exactOptional(),
        'prefs/cardCovers': z.boolean().exactOptional(),
        'prefs/hideVotes': z.boolean().exactOptional(),
        'prefs/invitations': z.string().exactOptional(),
        'prefs/voting': z.string().exactOptional(),
        'prefs/comments': z.string().exactOptional(),
        'prefs/background': z.string().exactOptional(),
        'prefs/cardAging': z.string().exactOptional(),
        'prefs/calendarFeedEnabled': z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdField: t.procedure.input(z.object({ id: z.string(), field: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsBoardIdActions: t.procedure
    .input(
      z.object({
        boardId: z.string(),
        fields: ActionSchema.exactOptional(),
        filter: z.string().exactOptional(),
        format: z.string().default('list').exactOptional(),
        idModels: z.string().exactOptional(),
        limit: z.number().default(50).exactOptional(),
        member: z.boolean().default(true).exactOptional(),
        member_fields: z
          .string()
          .default(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          )
          .exactOptional(),
        memberCreator: z.boolean().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          )
          .exactOptional(),
        page: z.number().default(0).exactOptional(),
        reactions: z.boolean().exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdBoardStars: t.procedure
    .input(z.object({ boardId: z.string(), filter: z.string().default('mine').exactOptional() }))
    .output(z.array(z.xor([BoardStarsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdChecklists: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCards: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCardsFilter: t.procedure
    .input(
      z.object({
        id: z.string(),
        filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCustomFields: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLabels: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: LabelSchema.exactOptional(),
        limit: z.int32().min(0).max(1000).default(50).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLabels: t.procedure
    .input(z.object({ id: z.string(), name: z.string(), color: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLists: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        cards: ViewFilterSchema.exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: ViewFilterSchema.exactOptional(),
        fields: z.string().default('all').exactOptional(),
      }),
    )
    .output(z.array(TrelloListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLists: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string(),
        pos: z.string().default('top').exactOptional(),
      }),
    )
    .output(TrelloListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdListsFilter: t.procedure
    .input(z.object({ id: TrelloIDSchema, filter: ViewFilterSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdMembers: t.procedure.input(z.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBoardsIdMembers: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        email: z.email(),
        type: z.enum(['admin', 'normal', 'observer']).default('normal').exactOptional(),
        fullName: z
          .string()
          .meta({
            description:
              'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembersIdMember: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        type: z.enum(['admin', 'normal', 'observer']),
        allowBillableGuest: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdMembersIdMember: t.procedure
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembershipsIdMembership: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        type: z.enum(['admin', 'normal', 'observer']),
        member_fields: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsEmailPosition: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.enum(['bottom', 'top']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsIdEmailList: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebar: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarActivity: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarBoardActions: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarMembers: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(16384),
        defaultLabels: z.boolean().default(true).exactOptional(),
        defaultLists: z.boolean().default(true).exactOptional(),
        desc: z.string().min(0).max(16384).exactOptional(),
        idOrganization: TrelloIDSchema.exactOptional(),
        idBoardSource: TrelloIDSchema.exactOptional(),
        keepFromSource: z.enum(['cards', 'none']).default('none').exactOptional(),
        powerUps: z.enum(['all', 'calendar', 'cardAging', 'recap', 'voting']).exactOptional(),
        prefs_permissionLevel: z
          .enum(['org', 'private', 'public'])
          .default('private')
          .exactOptional(),
        prefs_voting: z
          .enum(['disabled', 'members', 'observers', 'org', 'public'])
          .default('disabled')
          .exactOptional(),
        prefs_comments: z
          .enum(['disabled', 'members', 'observers', 'org', 'public'])
          .default('members')
          .exactOptional(),
        prefs_invitations: z.enum(['members', 'admins']).default('members').exactOptional(),
        prefs_selfJoin: z.boolean().default(true).exactOptional(),
        prefs_cardCovers: z.boolean().default(true).exactOptional(),
        prefs_background: z
          .enum(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey'])
          .default('blue')
          .exactOptional(),
        prefs_cardAging: z.enum(['pirate', 'regular']).default('regular').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdCalendarKeyGenerate: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdEmailKeyGenerate: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBoardsIdIdTags: t.procedure
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdMarkAsViewed: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdBoardPlugins: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPlugins: t.procedure
    .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPluginsIdPlugin: t.procedure
    .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdPlugins: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['enabled', 'available']).default('enabled').exactOptional(),
      }),
    )
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdExports: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        attachments: z.boolean().default(false).exactOptional(),
        attachment_age: z.number().min(0).max(3650).default(0).exactOptional(),
      }),
    )
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExport: t.procedure
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdExportsIdExport: t.procedure
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExportDownload: t.procedure
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsMostRecent: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
