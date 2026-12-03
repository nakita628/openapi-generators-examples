import { os } from '@orpc/server'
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

export const getBoardsIdMemberships = os
  .route({
    method: 'GET',
    path: '/boards/{id}/memberships',
    summary: 'Get Memberships of a Board',
    description: 'Get information about the memberships users have to the board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z.enum(['admins', 'all', 'none', 'normal']).default('all').exactOptional(),
      activity: z.stringbool().default(false).exactOptional(),
      orgMemberType: z.stringbool().default(false).exactOptional(),
      member: z.stringbool().default(false).exactOptional(),
      member_fields: MemberFieldsSchema.default('fullname,username').exactOptional(),
    }),
  )
  .output(MembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsId = os
  .route({
    method: 'GET',
    path: '/boards/{id}',
    summary: 'Get a Board',
    description: 'Request a single board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      actions: z.string().default('all').exactOptional(),
      boardStars: z.string().default('none').exactOptional(),
      cards: z.string().default('none').exactOptional(),
      card_pluginData: z.stringbool().default(false).exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      customFields: z.stringbool().default(false).exactOptional(),
      fields: z
        .string()
        .default('name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames')
        .exactOptional(),
      labels: z.string().exactOptional(),
      lists: z.string().default('open').exactOptional(),
      members: z.string().default('none').exactOptional(),
      memberships: z.string().default('none').exactOptional(),
      pluginData: z.stringbool().default(false).exactOptional(),
      organization: z.stringbool().default(false).exactOptional(),
      organization_pluginData: z.stringbool().default(false).exactOptional(),
      myPrefs: z.stringbool().default(false).exactOptional(),
      tags: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsId = os
  .route({
    method: 'PUT',
    path: '/boards/{id}',
    summary: 'Update a Board',
    description: 'Update an existing board by id',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      desc: z.string().exactOptional(),
      closed: z.stringbool().exactOptional(),
      subscribed: TrelloIDSchema.exactOptional(),
      idOrganization: z.string().exactOptional(),
      'prefs/permissionLevel': z.string().exactOptional(),
      'prefs/selfJoin': z.stringbool().exactOptional(),
      'prefs/cardCovers': z.stringbool().exactOptional(),
      'prefs/hideVotes': z.stringbool().exactOptional(),
      'prefs/invitations': z.string().exactOptional(),
      'prefs/voting': z.string().exactOptional(),
      'prefs/comments': z.string().exactOptional(),
      'prefs/background': z.string().exactOptional(),
      'prefs/cardAging': z.string().exactOptional(),
      'prefs/calendarFeedEnabled': z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsId = os
  .route({
    method: 'DELETE',
    path: '/boards/{id}',
    summary: 'Delete a Board',
    description: 'Delete a board.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdField = os
  .route({
    method: 'GET',
    path: '/boards/{id}/{field}',
    summary: 'Get a field on a Board',
    description: 'Get a single, specific field on a board',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), field: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardIdActions = os
  .route({
    method: 'GET',
    path: '/boards/{boardId}/actions',
    summary: 'Get Actions of a Board',
    description:
      'Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      boardId: z.string(),
      fields: ActionSchema.exactOptional(),
      filter: z.string().exactOptional(),
      format: z.string().default('list').exactOptional(),
      idModels: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(50)
        .exactOptional(),
      member: z.stringbool().default(true).exactOptional(),
      member_fields: z
        .string()
        .default(
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        )
        .exactOptional(),
      memberCreator: z.stringbool().default(true).exactOptional(),
      memberCreator_fields: z
        .string()
        .default(
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      reactions: z.stringbool().exactOptional(),
      before: z.string().exactOptional(),
      since: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsBoardIdBoardStars = os
  .route({
    method: 'GET',
    path: '/boards/{boardId}/boardStars',
    summary: 'Get boardStars on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ boardId: z.string(), filter: z.string().default('mine').exactOptional() }))
  .output(z.array(z.xor([BoardStarsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdChecklists = os
  .route({
    method: 'GET',
    path: '/boards/{id}/checklists',
    summary: 'Get Checklists on a Board',
    description: 'Get all of the checklists on a Board.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdCards = os
  .route({
    method: 'GET',
    path: '/boards/{id}/cards',
    summary: 'Get Cards on a Board',
    description:
      'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdCardsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{id}/cards/{filter}',
    summary: 'Get filtered Cards on a Board',
    description:
      'Get the Cards on a Board that match a given filter. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdCustomFields = os
  .route({
    method: 'GET',
    path: '/boards/{id}/customFields',
    summary: 'Get Custom Fields for Board',
    description: 'Get the Custom Field Definitions that exist on a board.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(CustomFieldSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdLabels = os
  .route({
    method: 'GET',
    path: '/boards/{id}/labels',
    summary: 'Get Labels on a Board',
    description: 'Get all of the Labels on a Board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: LabelSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1000),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdLabels = os
  .route({
    method: 'POST',
    path: '/boards/{id}/labels',
    summary: 'Create a Label on a Board',
    description: 'Create a new Label on a Board.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), name: z.string(), color: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdLists = os
  .route({
    method: 'GET',
    path: '/boards/{id}/lists',
    summary: 'Get Lists on a Board',
    description: 'Get the Lists on a Board',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdLists = os
  .route({
    method: 'POST',
    path: '/boards/{id}/lists',
    summary: 'Create a List on a Board',
    description: 'Create a new List on a Board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string(),
      pos: z.string().default('top').exactOptional(),
    }),
  )
  .output(TrelloListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdListsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{id}/lists/{filter}',
    summary: 'Get filtered Lists on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, filter: ViewFilterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdMembers = os
  .route({
    method: 'GET',
    path: '/boards/{id}/members',
    summary: 'Get the Members of a Board',
    description: 'Get the Members for a board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMembers = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/members',
    summary: 'Invite Member to Board via email',
    description: 'Invite a Member to a Board via their email address.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMembersIdMember = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/members/{idMember}',
    summary: 'Add a Member to a Board',
    description: 'Add a member to the board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      type: z.enum(['admin', 'normal', 'observer']),
      allowBillableGuest: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/boards/{id}/members/{idMember}',
    summary: 'Remove Member from Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMembershipsIdMembership = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/memberships/{idMembership}',
    summary: 'Update Membership of Member on a Board',
    description: 'Update an existing board by id',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsEmailPosition = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/emailPosition',
    summary: 'Update emailPosition Pref on a Board',
    description: 'Update emailPosition Pref on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.enum(['bottom', 'top']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsIdEmailList = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/idEmailList',
    summary: 'Update idEmailList Pref on a Board',
    description: 'Change the default list that email-to-board cards are created in.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebar = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebar',
    summary: 'Update showSidebar Pref on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarActivity = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarActivity',
    summary: 'Update showSidebarActivity Pref on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarBoardActions = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarBoardActions',
    summary: 'Update showSidebarBoardActions Pref on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarMembers = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarMembers',
    summary: 'Update showSidebarMembers Pref on a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoards = os
  .route({
    method: 'POST',
    path: '/boards/',
    summary: 'Create a Board',
    description: 'Create a new board.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().min(1).max(16384),
      defaultLabels: z.stringbool().default(true).exactOptional(),
      defaultLists: z.stringbool().default(true).exactOptional(),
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
      prefs_selfJoin: z.stringbool().default(true).exactOptional(),
      prefs_cardCovers: z.stringbool().default(true).exactOptional(),
      prefs_background: z
        .enum(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey'])
        .default('blue')
        .exactOptional(),
      prefs_cardAging: z.enum(['pirate', 'regular']).default('regular').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdCalendarKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{id}/calendarKey/generate',
    summary: 'Create a calendarKey for a Board',
    description: 'Create a new board.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdEmailKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{id}/emailKey/generate',
    summary: 'Create a emailKey for a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdIdTags = os
  .route({
    method: 'POST',
    path: '/boards/{id}/idTags',
    summary: 'Create a Tag for a Board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{id}/markAsViewed',
    summary: 'Mark Board as viewed',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardPlugins = os
  .route({
    method: 'GET',
    path: '/boards/{id}/boardPlugins',
    summary: 'Get Enabled Power-Ups on Board',
    description: 'Get the enabled Power-Ups on a board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(PluginSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardPlugins = os
  .route({
    method: 'POST',
    path: '/boards/{id}/boardPlugins',
    summary: 'Enable a Power-Up on a Board',
    description: 'Enable a Power-Up on a Board',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsIdBoardPluginsIdPlugin = os
  .route({
    method: 'DELETE',
    path: '/boards/{id}/boardPlugins/{idPlugin}',
    summary: 'Disable a Power-Up on a Board',
    description: 'Disable a Power-Up on a board',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdPlugins = os
  .route({
    method: 'GET',
    path: '/boards/{id}/plugins',
    summary: 'Get Power-Ups on a Board',
    description: 'List the Power-Ups on a board',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z.enum(['enabled', 'available']).default('enabled').exactOptional(),
    }),
  )
  .output(PluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdExports = os
  .route({
    method: 'POST',
    path: '/boards/{id}/exports',
    summary: 'Create an Export for a Board',
    description:
      'Kick off an export of a board. Only one export may be in progress for a board at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      attachments: z.stringbool().default(false).exactOptional(),
      attachment_age: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(3650),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsIdExport = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/{idExport}',
    summary: 'Get an Export for a Board',
    description: 'Get the status of a board export',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsIdExportsIdExport = os
  .route({
    method: 'DELETE',
    path: '/boards/{id}/exports/{idExport}',
    summary: 'Delete an Export for a Board',
    description: 'Soft-delete a board export',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsIdExportDownload = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/{idExport}/download',
    summary: 'Download an Export for a Board',
    description:
      'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
  })
  .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsMostRecent = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/mostRecent',
    summary: "Get a Board's Most Recent Export",
    description: 'Get the most recent successful export for a board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
