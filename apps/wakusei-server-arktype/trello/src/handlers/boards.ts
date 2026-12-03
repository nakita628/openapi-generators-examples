import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'admins' | 'all' | 'none' | 'normal'"),
      'activity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orgMemberType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': MemberFieldsSchema,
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
    type({
      id: TrelloIDSchema,
      'actions?': type('string'),
      'boardStars?': type('string'),
      'cards?': type('string'),
      'card_pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'checklists?': type('string'),
      'customFields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string'),
      'labels?': type('string'),
      'lists?': type('string'),
      'members?': type('string'),
      'memberships?': type('string'),
      'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_pluginData?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'myPrefs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: TrelloIDSchema,
      'name?': type('string'),
      'desc?': type('string'),
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscribed?': TrelloIDSchema,
      'idOrganization?': type('string'),
      'prefs/permissionLevel?': type('string'),
      'prefs/selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/hideVotes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/invitations?': type('string'),
      'prefs/voting?': type('string'),
      'prefs/comments?': type('string'),
      'prefs/background?': type('string'),
      'prefs/cardAging?': type('string'),
      'prefs/calendarFeedEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdField = os
  .route({
    method: 'GET',
    path: '/boards/{id}/{field}',
    summary: 'Get a field on a Board',
    description: 'Get a single, specific field on a board',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), field: type('string') }))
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
    type({
      boardId: type('string'),
      'fields?': ActionSchema,
      'filter?': type('string'),
      'format?': type('string'),
      'idModels?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': type('string'),
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reactions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'before?': type('string'),
      'since?': type('string'),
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
  .input(type({ boardId: type('string'), 'filter?': type('string') }))
  .output(type(BoardStarsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdChecklists = os
  .route({
    method: 'GET',
    path: '/boards/{id}/checklists',
    summary: 'Get Checklists on a Board',
    description: 'Get all of the checklists on a Board.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      filter: type("'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'"),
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
  .input(type({ id: TrelloIDSchema }))
  .output(type(CustomFieldSchema).array())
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
    type({
      id: TrelloIDSchema,
      'fields?': LabelSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
        ),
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
  .input(type({ id: type('string'), name: type('string'), color: type('string') }))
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
    type({
      id: TrelloIDSchema,
      'cards?': ViewFilterSchema,
      'card_fields?': type('string'),
      'filter?': ViewFilterSchema,
      'fields?': type('string'),
    }),
  )
  .output(type(TrelloListSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdLists = os
  .route({
    method: 'POST',
    path: '/boards/{id}/lists',
    summary: 'Create a List on a Board',
    description: 'Create a new List on a Board.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, name: type('string'), 'pos?': type('string') }))
  .output(TrelloListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdListsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{id}/lists/{filter}',
    summary: 'Get filtered Lists on a Board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, filter: ViewFilterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdMembers = os
  .route({
    method: 'GET',
    path: '/boards/{id}/members',
    summary: 'Get the Members of a Board',
    description: 'Get the Members for a board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      email: type('string.email'),
      'type?': type("'admin' | 'normal' | 'observer'"),
      'fullName?': type('string').describe(
        'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
      ),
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
    type({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      type: type("'admin' | 'normal' | 'observer'"),
      'allowBillableGuest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      idMembership: TrelloIDSchema,
      type: type("'admin' | 'normal' | 'observer'"),
      'member_fields?': type(
        "'all' | 'avatarHash' | 'bio' | 'bioData' | 'confirmed' | 'fullName' | 'idPremOrgsAdmin' | 'initials' | 'memberType' | 'products' | 'status' | 'url' | 'username'",
      ),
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
  .input(type({ id: TrelloIDSchema, value: type("'bottom' | 'top'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsIdEmailList = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/idEmailList',
    summary: 'Update idEmailList Pref on a Board',
    description: 'Change the default list that email-to-board cards are created in.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebar = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebar',
    summary: 'Update showSidebar Pref on a Board',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarActivity = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarActivity',
    summary: 'Update showSidebarActivity Pref on a Board',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarBoardActions = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarBoardActions',
    summary: 'Update showSidebarBoardActions Pref on a Board',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebarMembers = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebarMembers',
    summary: 'Update showSidebarMembers Pref on a Board',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'defaultLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'defaultLists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'desc?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'idOrganization?': TrelloIDSchema,
      'idBoardSource?': TrelloIDSchema,
      'keepFromSource?': type("'cards' | 'none'"),
      'powerUps?': type("'all' | 'calendar' | 'cardAging' | 'recap' | 'voting'"),
      'prefs_permissionLevel?': type("'org' | 'private' | 'public'"),
      'prefs_voting?': type("'disabled' | 'members' | 'observers' | 'org' | 'public'"),
      'prefs_comments?': type("'disabled' | 'members' | 'observers' | 'org' | 'public'"),
      'prefs_invitations?': type("'members' | 'admins'"),
      'prefs_selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs_cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs_background?': type(
        "'blue' | 'orange' | 'green' | 'red' | 'purple' | 'pink' | 'lime' | 'sky' | 'grey'",
      ),
      'prefs_cardAging?': type("'pirate' | 'regular'"),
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
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdEmailKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{id}/emailKey/generate',
    summary: 'Create a emailKey for a Board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdIdTags = os
  .route({
    method: 'POST',
    path: '/boards/{id}/idTags',
    summary: 'Create a Tag for a Board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{id}/markAsViewed',
    summary: 'Mark Board as viewed',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardPlugins = os
  .route({
    method: 'GET',
    path: '/boards/{id}/boardPlugins',
    summary: 'Get Enabled Power-Ups on Board',
    description: 'Get the enabled Power-Ups on a board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(PluginSchema).array())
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
  .input(type({ id: TrelloIDSchema, 'idPlugin?': TrelloIDSchema }))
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
  .input(type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdPlugins = os
  .route({
    method: 'GET',
    path: '/boards/{id}/plugins',
    summary: 'Get Power-Ups on a Board',
    description: 'List the Power-Ups on a board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'filter?': type("'enabled' | 'available'") }))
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
    type({
      id: TrelloIDSchema,
      'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'attachment_age?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 3650'),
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
  .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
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
  .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsIdExportDownload = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/{idExport}/download',
    summary: 'Download an Export for a Board',
    description:
      'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
  })
  .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsMostRecent = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/mostRecent',
    summary: "Get a Board's Most Recent Export",
    description: 'Get the most recent successful export for a board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
