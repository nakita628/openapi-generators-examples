import { os } from '@orpc/server'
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

export const getBoardsIdMemberships = os
  .route({
    method: 'GET',
    path: '/boards/{id}/memberships',
    summary: 'Get Memberships of a Board',
    description: 'Get information about the memberships users have to the board.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(v.optional(v.picklist(['admins', 'all', 'none', 'normal']), 'all')),
      activity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      orgMemberType: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      member_fields: v.optional(v.optional(MemberFieldsSchema, 'fullname,username')),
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
    v.object({
      id: TrelloIDSchema,
      actions: v.optional(v.optional(v.string(), 'all')),
      boardStars: v.optional(v.optional(v.string(), 'none')),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_pluginData: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      checklists: v.optional(v.optional(v.string(), 'none')),
      customFields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(
        v.optional(
          v.string(),
          'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
        ),
      ),
      labels: v.optional(v.string()),
      lists: v.optional(v.optional(v.string(), 'open')),
      members: v.optional(v.optional(v.string(), 'none')),
      memberships: v.optional(v.optional(v.string(), 'none')),
      pluginData: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organization: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organization_pluginData: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      myPrefs: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      tags: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      desc: v.optional(v.string()),
      closed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      subscribed: v.optional(TrelloIDSchema),
      idOrganization: v.optional(v.string()),
      'prefs/permissionLevel': v.optional(v.string()),
      'prefs/selfJoin': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'prefs/cardCovers': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'prefs/hideVotes': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'prefs/invitations': v.optional(v.string()),
      'prefs/voting': v.optional(v.string()),
      'prefs/comments': v.optional(v.string()),
      'prefs/background': v.optional(v.string()),
      'prefs/cardAging': v.optional(v.string()),
      'prefs/calendarFeedEnabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdField = os
  .route({
    method: 'GET',
    path: '/boards/{id}/{field}',
    summary: 'Get a field on a Board',
    description: 'Get a single, specific field on a board',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), field: v.string() }))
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
    v.object({
      boardId: v.string(),
      fields: v.optional(ActionSchema),
      filter: v.optional(v.string()),
      format: v.optional(v.optional(v.string(), 'list')),
      idModels: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      member_fields: v.optional(
        v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
      ),
      memberCreator: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      memberCreator_fields: v.optional(
        v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      reactions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      before: v.optional(v.string()),
      since: v.optional(v.string()),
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
  .input(v.object({ boardId: v.string(), filter: v.optional(v.optional(v.string(), 'mine')) }))
  .output(v.array(v.union([BoardStarsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdChecklists = os
  .route({
    method: 'GET',
    path: '/boards/{id}/checklists',
    summary: 'Get Checklists on a Board',
    description: 'Get all of the checklists on a Board.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      filter: v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(CustomFieldSchema))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(LabelSchema),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
  .input(v.object({ id: v.string(), name: v.string(), color: v.string() }))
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
    v.object({
      id: TrelloIDSchema,
      cards: v.optional(ViewFilterSchema),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(ViewFilterSchema),
      fields: v.optional(v.optional(v.string(), 'all')),
    }),
  )
  .output(v.array(TrelloListSchema))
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
    v.object({
      id: TrelloIDSchema,
      name: v.string(),
      pos: v.optional(v.optional(v.string(), 'top')),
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
  .input(v.object({ id: TrelloIDSchema, filter: ViewFilterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdMembers = os
  .route({
    method: 'GET',
    path: '/boards/{id}/members',
    summary: 'Get the Members of a Board',
    description: 'Get the Members for a board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      email: v.pipe(v.string(), v.email()),
      type: v.optional(v.optional(v.picklist(['admin', 'normal', 'observer']), 'normal')),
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
    v.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      type: v.picklist(['admin', 'normal', 'observer']),
      allowBillableGuest: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsEmailPosition = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/emailPosition',
    summary: 'Update emailPosition Pref on a Board',
    description: 'Update emailPosition Pref on a Board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: v.picklist(['bottom', 'top']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsIdEmailList = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/idEmailList',
    summary: 'Update idEmailList Pref on a Board',
    description: 'Change the default list that email-to-board cards are created in.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdMyPrefsShowSidebar = os
  .route({
    method: 'PUT',
    path: '/boards/{id}/myPrefs/showSidebar',
    summary: 'Update showSidebar Pref on a Board',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    v.object({
      id: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    v.object({
      id: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    v.object({
      id: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
      defaultLabels: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      defaultLists: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      desc: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
      idOrganization: v.optional(TrelloIDSchema),
      idBoardSource: v.optional(TrelloIDSchema),
      keepFromSource: v.optional(v.optional(v.picklist(['cards', 'none']), 'none')),
      powerUps: v.optional(v.picklist(['all', 'calendar', 'cardAging', 'recap', 'voting'])),
      prefs_permissionLevel: v.optional(
        v.optional(v.picklist(['org', 'private', 'public']), 'private'),
      ),
      prefs_voting: v.optional(
        v.optional(v.picklist(['disabled', 'members', 'observers', 'org', 'public']), 'disabled'),
      ),
      prefs_comments: v.optional(
        v.optional(v.picklist(['disabled', 'members', 'observers', 'org', 'public']), 'members'),
      ),
      prefs_invitations: v.optional(v.optional(v.picklist(['members', 'admins']), 'members')),
      prefs_selfJoin: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      prefs_cardCovers: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      prefs_background: v.optional(
        v.optional(
          v.picklist(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey']),
          'blue',
        ),
      ),
      prefs_cardAging: v.optional(v.optional(v.picklist(['pirate', 'regular']), 'regular')),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdEmailKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{id}/emailKey/generate',
    summary: 'Create a emailKey for a Board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdIdTags = os
  .route({
    method: 'POST',
    path: '/boards/{id}/idTags',
    summary: 'Create a Tag for a Board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{id}/markAsViewed',
    summary: 'Mark Board as viewed',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardPlugins = os
  .route({
    method: 'GET',
    path: '/boards/{id}/boardPlugins',
    summary: 'Get Enabled Power-Ups on Board',
    description: 'Get the enabled Power-Ups on a board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(PluginSchema))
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
  .input(v.object({ id: TrelloIDSchema, idPlugin: v.optional(TrelloIDSchema) }))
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
  .input(v.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(v.optional(v.picklist(['enabled', 'available']), 'enabled')),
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
    v.object({
      id: TrelloIDSchema,
      attachments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      attachment_age: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3650 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(3650),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
  .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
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
  .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsIdExportDownload = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/{idExport}/download',
    summary: 'Download an Export for a Board',
    description:
      'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
  })
  .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdExportsMostRecent = os
  .route({
    method: 'GET',
    path: '/boards/{id}/exports/mostRecent',
    summary: "Get a Board's Most Recent Export",
    description: 'Get the most recent successful export for a board',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
