import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionFieldsSchema,
  ActionSchema,
  AttachmentFieldsSchema,
  AttachmentSchema,
  BlockedKeySchema,
  BoardBackgroundSchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardStarsSchema,
  CardFieldsSchema,
  CardSchema,
  ChannelSchema,
  CheckItemSchema,
  ClaimableOrganizationsSchema,
  ColorSchema,
  CustomEmojiSchema,
  CustomFieldItemsSchema,
  CustomFieldSchema,
  CustomStickerSchema,
  EmojiSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  EnterpriseSchema,
  ExportSchema,
  LabelSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  MembershipSchema,
  MembershipsSchema,
  NotificationChannelSettingsSchema,
  NotificationFieldsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  PluginDataSchema,
  PluginListingSchema,
  PluginSchema,
  PosStringOrNumberSchema,
  SavedSearchSchema,
  TagSchema,
  TokenFieldsSchema,
  TokenSchema,
  TransferrableOrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
  ViewFilterSchema,
  WebhookSchema,
} from './components'

export const contract = {
  getActionsId: oc
    .route({
      method: 'GET',
      path: '/actions/{id}',
      summary: 'Get an Action',
      description:
        'Get an Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string'),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': type('string'),
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': type('string'),
      }),
    ),
  putActionsId: oc
    .route({
      method: 'PUT',
      path: '/actions/{id}',
      summary: 'Update an Action',
      description:
        'Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, text: type('string') })),
  deleteActionsId: oc
    .route({
      method: 'DELETE',
      path: '/actions/{id}',
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getActionsIdField: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/{field}',
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema),
  getActionsIdBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/board',
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(BoardSchema),
  getActionsIdCard: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/card',
      summary: 'Get the Card for an Action',
      description: 'Get the card for an action',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': CardFieldsSchema }))
    .output(CardSchema),
  getActionsIdList: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/list',
      summary: 'Get the List for an Action',
      description: 'Get the List for an Action',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': ListFieldsSchema }))
    .output(TrelloListSchema),
  getActionsIdMember: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/member',
      summary: 'Get the Member of an Action',
      description:
        'Gets the member of an action (not the creator)\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema),
  getActionsIdMemberCreator: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/memberCreator',
      summary: 'Get the Member Creator of an Action',
      description:
        'Get the Member who created the Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema),
  getActionsIdOrganization: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/organization',
      summary: 'Get the Organization of an Action',
      description: 'Get the Organization of an Action',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(OrganizationSchema),
  putActionsIdText: oc
    .route({
      method: 'PUT',
      path: '/actions/{id}/text',
      summary: 'Update a Comment Action',
      description: 'Update a comment action\n',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: type('string') })),
  getActionsIdActionReactions: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactions',
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: TrelloIDSchema,
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postActionsIdActionReactions: oc
    .route({
      method: 'POST',
      path: '/actions/{idAction}/reactions',
      summary: 'Create Reaction for Action',
      description: 'Adds a new reaction to an action\n',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: TrelloIDSchema,
        'shortName?': type('string').describe(
          'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
        ),
        'skinVariation?': type('string').describe(
          'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
        ),
        'native?': type('string').describe(
          'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
        ),
        'unified?': type('string').describe(
          'The `unified` value of the emoji to add. See [/emoji](#emoji)',
        ),
      }),
    ),
  getActionsIdActionReactionsId: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactions/{id}',
      summary: "Get Action's Reaction",
      description: 'Get information for a reaction',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteActionsIdActionReactionsId: oc
    .route({
      method: 'DELETE',
      path: '/actions/{idAction}/reactions/{id}',
      summary: "Delete Action's Reaction",
      description: 'Deletes a reaction\n',
      successDescription: 'Success',
    })
    .input(type({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
  getActionsIdActionReactionsSummary: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactionsSummary',
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      successDescription: 'Success',
    })
    .input(type({ idAction: TrelloIDSchema })),
  getApplicationsKeyCompliance: oc
    .route({
      method: 'GET',
      path: '/applications/{key}/compliance',
      summary: "Get Application's compliance data",
      successDescription: 'Success',
    })
    .input(type({ key: type('string') })),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      summary: 'Batch Requests',
      description: 'Make up to 10 GET requests in a single, batched API call.',
      successDescription: 'Success',
    })
    .input(type({ urls: type('string') })),
  getBoardsIdMemberships: oc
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
    .output(MembershipsSchema),
  getBoardsId: oc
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
        'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(BoardSchema),
  putBoardsId: oc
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
    ),
  deleteBoardsId: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}',
      summary: 'Delete a Board',
      description: 'Delete a board.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') })),
  getBoardsIdField: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/{field}',
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), field: type('string') })),
  getBoardsBoardIdActions: oc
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
        'reactions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'before?': type('string'),
        'since?': type('string'),
      }),
    ),
  getBoardsBoardIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/boards/{boardId}/boardStars',
      summary: 'Get boardStars on a Board',
      successDescription: 'Success',
    })
    .input(type({ boardId: type('string'), 'filter?': type('string') }))
    .output(type(BoardStarsSchema).array()),
  getBoardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/checklists',
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') })),
  getBoardsIdCards: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/cards',
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') })),
  getBoardsIdCardsFilter: oc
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
    ),
  getBoardsIdCustomFields: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/customFields',
      summary: 'Get Custom Fields for Board',
      description: 'Get the Custom Field Definitions that exist on a board.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomFieldSchema).array()),
  getBoardsIdLabels: oc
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
    ),
  postBoardsIdLabels: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/labels',
      summary: 'Create a Label on a Board',
      description: 'Create a new Label on a Board.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), name: type('string'), color: type('string') })),
  getBoardsIdLists: oc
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
    .output(type(TrelloListSchema).array()),
  postBoardsIdLists: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/lists',
      summary: 'Create a List on a Board',
      description: 'Create a new List on a Board.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, name: type('string'), 'pos?': type('string') }))
    .output(TrelloListSchema),
  getBoardsIdListsFilter: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/lists/{filter}',
      summary: 'Get filtered Lists on a Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, filter: ViewFilterSchema })),
  getBoardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/members',
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  putBoardsIdMembers: oc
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
    ),
  putBoardsIdMembersIdMember: oc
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
        'allowBillableGuest?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteBoardsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/members/{idMember}',
      summary: 'Remove Member from Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putBoardsIdMembershipsIdMembership: oc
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
    ),
  putBoardsIdMyPrefsEmailPosition: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/emailPosition',
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: type("'bottom' | 'top'") })),
  putBoardsIdMyPrefsIdEmailList: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/idEmailList',
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putBoardsIdMyPrefsShowSidebar: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarActivity: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarBoardActions: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarMembers: oc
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
    ),
  postBoards: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'defaultLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'defaultLists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'desc?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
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
    ),
  postBoardsIdCalendarKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/calendarKey/generate',
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  postBoardsIdEmailKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/emailKey/generate',
      summary: 'Create a emailKey for a Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  postBoardsIdIdTags: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/idTags',
      summary: 'Create a Tag for a Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema })),
  postBoardsIdMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/markAsViewed',
      summary: 'Mark Board as viewed',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getBoardsIdBoardPlugins: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/boardPlugins',
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(PluginSchema).array()),
  postBoardsIdBoardPlugins: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/boardPlugins',
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'idPlugin?': TrelloIDSchema })),
  deleteBoardsIdBoardPluginsIdPlugin: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/boardPlugins/{idPlugin}',
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
  getBoardsIdPlugins: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/plugins',
      summary: 'Get Power-Ups on a Board',
      description: 'List the Power-Ups on a board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'filter?': type("'enabled' | 'available'") }))
    .output(PluginSchema),
  postBoardsIdExports: oc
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
    .output(ExportSchema),
  getBoardsIdExportsIdExport: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema),
  deleteBoardsIdExportsIdExport: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsIdExportDownload: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}/download',
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
    })
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsMostRecent: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/mostRecent',
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(ExportSchema),
  postCards: oc
    .route({
      method: 'POST',
      path: '/cards',
      summary: 'Create a new Card',
      description:
        'Create a new card. Query parameters may also be replaced with a JSON request body instead.',
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('string'),
        'desc?': type('string'),
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(
                type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .atLeast(0),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        idList: TrelloIDSchema,
        'idMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
        'idLabels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
        'urlSource?': type('string.url'),
        'fileSource?': type('File'),
        'mimeType?': type('string'),
        'idCardSource?': TrelloIDSchema,
        'keepFromSource?': type(
          "'all' | 'attachments' | 'checklists' | 'comments' | 'customFields' | 'due' | 'start' | 'labels' | 'members' | 'start' | 'stickers'",
        ),
        'address?': type('string'),
        'locationName?': type('string'),
        'coordinates?': type('string'),
        'cardRole?': type("'separator' | 'board' | 'mirror' | 'link' | null"),
      }),
    )
    .output(CardSchema),
  getCardsId: oc
    .route({
      method: 'GET',
      path: '/cards/{id}',
      summary: 'Get a Card',
      description: 'Get a card by its ID',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': type('string'),
        'actions?': type('string'),
        'attachments?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'cover'"),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'attachment_fields?': type('string'),
        'members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': type('string'),
        'membersVoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberVoted_fields?': type('string'),
        'checkItemStates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'checklists?': type('string'),
        'checklist_fields?': type('string'),
        'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'board_fields?': type('string'),
        'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sticker_fields?': type('string'),
        'customFieldItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CardSchema),
  putCardsId: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}',
      summary: 'Update a Card',
      description:
        'Update a card. Query parameters may also be replaced with a JSON request body instead.',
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
        'idMembers?': TrelloIDSchema,
        'idAttachmentCover?': TrelloIDSchema,
        'idList?': TrelloIDSchema,
        'idLabels?': TrelloIDSchema,
        'idBoard?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'due?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string'),
        'locationName?': type('string'),
        'coordinates?': type('string'),
        'cover?': type({
          'value?': type({
            'color?': type(
              "'pink' | 'yellow' | 'lime' | 'blue' | 'black' | 'orange' | 'red' | 'purple' | 'sky' | 'green'",
            ).describe(
              'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
            ),
            'brightness?': type("'dark' | 'light'").describe(
              'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
            ),
            'url?': type('string.url').describe(
              'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
            ),
          }).describe(
            "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
          ),
        }),
      }),
    )
    .output(CardSchema),
  deleteCardsId: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}',
      summary: 'Delete a Card',
      description: 'Delete a Card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getCardsIdField: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/{field}',
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: CardFieldsSchema }))
    .output(CardSchema),
  getCardsIdActions: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/actions',
      summary: 'Get Actions on a Card',
      description:
        'List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number <= 19'),
      }),
    )
    .output(type(ActionSchema).array()),
  getCardsIdAttachments: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments',
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string'), 'filter?': type('string') }))
    .output(type(AttachmentSchema).array()),
  postCardsIdAttachments: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/attachments',
      summary: 'Create Attachment On Card',
      description:
        'Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'name?': type('string'),
        'file?': type('File'),
        'mimeType?': type('string'),
        'url?': type('string'),
        'setCover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(AttachmentSchema).array()),
  getCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AttachmentFieldsSchema).array(),
          ),
        ),
      }),
    )
    .output(type(AttachmentSchema).array()),
  deleteCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
  getCardsIdBoard: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/board',
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  getCardsIdCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checkItemStates',
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  getCardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checklists',
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'checkItems?': type("'all' | 'none'"),
        'checkItem_fields?': type(
          "'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        ),
        'filter?': type("'all' | 'none'"),
        'fields?': type("'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type'"),
      }),
    ),
  postCardsIdChecklists: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/checklists',
      summary: 'Create Checklist on a Card',
      description: 'Create a new checklist on a card',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'name?': type('string'),
        'idChecklistSource?': TrelloIDSchema,
        'pos?': type('string'),
      }),
    ),
  getCardsIdCheckItemIdCheckItem: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checkItem/{idCheckItem}',
      summary: 'Get checkItem on a Card',
      description: 'Get a specific checkItem on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema, 'fields?': type('string') })),
  putCardsIdCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/checkItem/{idCheckItem}',
      summary: 'Update a checkItem on a Card',
      description: 'Update an item in a checklist on a card.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        'name?': type('string'),
        'state?': type("'complete' | 'incomplete'"),
        'idChecklist?': TrelloIDSchema,
        'pos?': PosStringOrNumberSchema,
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'idMember?': TrelloIDSchema,
      }),
    ),
  deleteCardsIdCheckItemIdCheckItem: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/checkItem/{idCheckItem}',
      summary: 'Delete checkItem on a Card',
      description: 'Delete a checklist item',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  getCardsIdList: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/list',
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  getCardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/members',
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  getCardsIdMembersVoted: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/membersVoted',
      summary: 'Get Members who have voted on a Card',
      description: 'Get the members who have voted on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  postCardsIdMembersVoted: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/membersVoted',
      summary: 'Add Member vote to Card',
      description: 'Vote on the card for a given member.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getCardsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/pluginData',
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getCardsIdStickers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/stickers',
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  postCardsIdStickers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/stickers',
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        image: type('string'),
        top: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        left: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        zIndex: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rotate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(0)
              .atMost(360),
          ),
      }),
    ),
  getCardsIdStickersIdSticker: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/stickers/{idSticker}',
      summary: 'Get a Sticker on a Card',
      description: 'Get a specific sticker on a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema, 'fields?': type('string') })),
  putCardsIdStickersIdSticker: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/stickers/{idSticker}',
      summary: 'Update a Sticker on a Card',
      description: 'Update a sticker on a card',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        left: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        zIndex: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rotate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(0)
              .atMost(360),
          ),
      }),
    ),
  deleteCardsIdStickersIdSticker: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/stickers/{idSticker}',
      summary: 'Delete a Sticker on a Card',
      description: 'Remove a sticker from the card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  putCardsIdActionsIdActionComments: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: type('string') })),
  deleteCardsIdActionsIdActionComments: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
  putCardsIdCardCustomFieldIdCustomFieldItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/customField/{idCustomField}/item',
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      successDescription: 'Success',
    })
    .input(type({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
  putCardsIdCardCustomFields: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/customFields',
      summary: 'Update Multiple Custom Field items on Card',
      description:
        'Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      successDescription: 'Success',
    })
    .input(
      type({
        'customFieldItems?': type(
          type({
            'idCustomField?': type('unknown').describe('The ID of the Custom Field'),
            'value?': type({
              'text?': 'string',
              'checked?': 'boolean',
              'date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'number?': 'string',
            }).describe(
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
            ),
            'idValue?': type('unknown').describe(
              'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
            ),
          }),
        )
          .array()
          .describe(
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          ),
      }),
    ),
  getCardsIdCustomFieldItems: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/customFieldItems',
      summary: 'Get Custom Field Items for a Card',
      description: 'Get the custom field items for a card.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomFieldItemsSchema).array()),
  postCardsIdActionsComments: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/actions/comments',
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, text: type('string') }))
    .output(ActionSchema),
  postCardsIdIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idLabels',
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema })),
  postCardsIdIdMembers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idMembers',
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema })),
  postCardsIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/labels',
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, color: type('string'), 'name?': type('string') })),
  postCardsIdMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/markAssociatedNotificationsRead',
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  deleteCardsIdIdLabelsIdLabel: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idLabels/{idLabel}',
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
  deleteCardsIdIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idMembers/{idMember}',
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteCardsIdMembersVotedIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/membersVoted/{idMember}',
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
        'pos?': PosStringOrNumberSchema,
      }),
    )
    .output(CheckItemSchema),
  deleteCardsIdChecklistsIdChecklist: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/checklists/{idChecklist}',
      summary: 'Delete a Checklist on a Card',
      description: 'Delete a checklist from a card',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      summary: 'Create a Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: TrelloIDSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': PosStringOrNumberSchema,
        'idChecklistSource?': TrelloIDSchema,
      }),
    ),
  getChecklistsId: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}',
      summary: 'Get a Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'cards?': type("'all' | 'closed' | 'none' | 'open' | 'visible'"),
        'checkItems?': type("'all' | 'none'"),
        'checkItem_fields?': type(
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        ),
        'fields?': type('string'),
      }),
    ),
  putChecklistsId: oc
    .route({
      method: 'PUT',
      path: '/checklists/{id}',
      summary: 'Update a Checklist',
      description: 'Update an existing checklist.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'name?': type('string'), 'pos?': PosStringOrNumberSchema })),
  deleteChecklistsId: oc
    .route({
      method: 'DELETE',
      path: '/checklists/{id}',
      summary: 'Delete a Checklist',
      description: 'Delete a checklist',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getChecklistsIdField: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/{field}',
      summary: 'Get field on a Checklist',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: type("'name' | 'pos'") })),
  putChecklistsIdField: oc
    .route({
      method: 'PUT',
      path: '/checklists/{id}/{field}',
      summary: 'Update field on a Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        field: type("'name' | 'pos'"),
        value: type(PosStringOrNumberSchema).or(TrelloIDSchema),
      }),
    ),
  getChecklistsIdBoard: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/board',
      summary: 'Get the Board the Checklist is on',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type("'all' | 'name'") })),
  getChecklistsIdCards: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/cards',
      summary: 'Get the Card a Checklist is on',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getChecklistsIdCheckItems: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/checkItems',
      summary: 'Get Checkitems on a Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type("'all' | 'none'"),
        'fields?': type(
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        ),
      }),
    ),
  postChecklistsIdCheckItems: oc
    .route({
      method: 'POST',
      path: '/checklists/{id}/checkItems',
      summary: 'Create Checkitem on Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': PosStringOrNumberSchema,
        'checked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'idMember?': TrelloIDSchema,
      }),
    ),
  getChecklistsIdCheckItemsIdCheckItem: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/checkItems/{idCheckItem}',
      summary: 'Get a Checkitem on a Checklist',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        'fields?': type(
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        ),
      }),
    ),
  deleteChecklistsIdCheckItemsIdCheckItem: oc
    .route({
      method: 'DELETE',
      path: '/checklists/{id}/checkItems/{idCheckItem}',
      summary: 'Delete Checkitem from Checklist',
      description: 'Remove an item from a checklist',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  postCustomFields: oc
    .route({
      method: 'POST',
      path: '/customFields',
      summary: 'Create a new Custom Field on a Board',
      description: 'Create a new Custom Field on a board.',
      successDescription: 'Success',
    })
    .input(
      type({
        idModel: TrelloIDSchema.describe(
          'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        ),
        modelType: type("'board'").describe(
          'The type of model that the Custom Field is being defined on. This should always be `board`.',
        ),
        name: type('string').describe('The name of the Custom Field'),
        type: type("'checkbox' | 'list' | 'number' | 'text' | 'date'").describe(
          'The type of Custom Field to create.',
        ),
        'options?': type('string').describe('If the type is `checkbox` '),
        pos: PosStringOrNumberSchema.describe(''),
        'display_cardFront?': type('boolean').describe(
          'Whether this Custom Field should be shown on the front of Cards',
        ),
      }),
    )
    .output(CustomFieldSchema),
  getCustomFieldsId: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}',
      summary: 'Get a Custom Field',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(CustomFieldSchema),
  putCustomFieldsId: oc
    .route({
      method: 'PUT',
      path: '/customFields/{id}',
      summary: 'Update a Custom Field definition',
      description: 'Update a Custom Field definition.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'name?': type('string').describe('The name of the Custom Field'),
        'pos?': PosStringOrNumberSchema,
        'display/cardFront?': type('boolean').describe(
          'Whether to display this custom field on the front of cards',
        ),
      }),
    )
    .output(CustomFieldSchema),
  deleteCustomFieldsId: oc
    .route({
      method: 'DELETE',
      path: '/customFields/{id}',
      summary: 'Delete a Custom Field definition',
      description: 'Delete a Custom Field from a board.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getCustomFieldsIdOptions: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options',
      summary: 'Get Options of Custom Field drop down',
      description: 'Get the options of a drop down Custom Field',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  postCustomFieldsIdOptions: oc
    .route({
      method: 'POST',
      path: '/customFields/{id}/options',
      summary: 'Add Option to Custom Field dropdown',
      description: 'Add an option to a dropdown Custom Field',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Get Option of Custom Field dropdown',
      description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'DELETE',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Delete Option of Custom Field dropdown',
      description: 'Delete an option from a Custom Field dropdown.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  getEmoji: oc
    .route({
      method: 'GET',
      path: '/emoji',
      summary: 'List available Emoji',
      description: 'List available Emoji',
      successDescription: 'Success',
    })
    .input(
      type({
        'locale?': type('string'),
        'spritesheets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EmojiSchema),
  getEnterprisesId: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}',
      summary: 'Get an Enterprise',
      description: 'Get an enterprise by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': type('string'),
        'members?': type('string'),
        'member_fields?': type('string'),
        'member_filter?': type('string'),
        'member_sort?': type('string'),
        'member_sortBy?': type('string'),
        'member_sortOrder?': type('string'),
        'member_startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'member_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'organizations?': type('string'),
        'organization_fields?': type('string'),
        'organization_paid_accounts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'organization_memberships?': type('string'),
      }),
    )
    .output(EnterpriseSchema),
  getEnterprisesIdAuditlog: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/auditlog',
      summary: 'Get auditlog data for an Enterprise',
      description:
        "Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is required for this route. \n\n NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions taken in AdminHub, but may not contain the source for those actions.",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(EnterpriseAuditLogSchema).array()),
  getEnterprisesIdAdmins: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/admins',
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
    .output(EnterpriseAdminSchema),
  getEnterprisesIdSignupUrl: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/signupUrl',
      summary: 'Get signupUrl for Enterprise',
      description: 'Get the signup URL for an enterprise.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'authenticate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'confirmationAccepted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'returnUrl?': type('string.url | null'),
        'tosAccepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'signupUrl?': 'string' })),
  getEnterprisesIdMembersQuery: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members/query',
      summary: 'Get Users of an Enterprise',
      description:
        "Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'licensed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deactivated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'collaborator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'activeSince?': type('string'),
        'inactiveSince?': type('string'),
        'search?': type('string'),
        'cursor?': type('string'),
      }),
    )
    .output(type(MembershipSchema).array()),
  getEnterprisesIdMembers: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members',
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': type('string'),
        'filter?': type('string | null'),
        'sort?': type('string'),
        'sortBy?': type('string'),
        'sortOrder?': type("'ascending' | 'descending' | 'asc' | 'desc' | null"),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
          ),
        'count?': type('string'),
        'organization_fields?': type('string'),
        'board_fields?': type('string'),
      }),
    )
    .output(type(MemberSchema).array()),
  getEnterprisesIdMembersIdMember: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members/{idMember}',
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        'fields?': type('string'),
        'organization_fields?': type('string'),
        'board_fields?': type('string'),
      }),
    )
    .output(MemberSchema),
  getEnterprisesIdTransferrableOrganizationIdOrganization: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/transferrable/organization/{idOrganization}',
      summary: 'Get whether an organization can be transferred to an enterprise.',
      description: 'Get whether an organization can be transferred to an enterprise.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
    .output(TransferrableOrganizationSchema),
  getEnterprisesIdTransferrableBulkIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/transferrable/bulk/{idOrganizations}',
      summary: 'Get a bulk list of organizations that can be transferred to an enterprise.',
      description:
        'Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OrganizationSchema).array(),
        ),
      }),
    )
    .output(type(TransferrableOrganizationSchema).array()),
  putEnterprisesIdEnterpriseJoinRequestBulk: oc
    .route({
      method: 'PUT',
      path: '/enterprises/${id}/enterpriseJoinRequest/bulk',
      summary:
        'Decline enterpriseJoinRequests from one organization or a bulk list of organizations.',
      description:
        'Decline enterpriseJoinRequests from one organization or bulk amount of organizations',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OrganizationSchema).array(),
        ),
      }),
    ),
  getEnterprisesIdClaimableOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/claimableOrganizations',
      summary: 'Get ClaimableOrganizations of an Enterprise',
      description:
        'Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'name?': type('string'),
        'activeSince?': type('string'),
        'inactiveSince?': type('string'),
      }),
    )
    .output(ClaimableOrganizationsSchema),
  getEnterprisesIdPendingOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/pendingOrganizations',
      summary: 'Get PendingOrganizations of an Enterprise',
      description: 'Get the Workspaces that are pending for the enterprise by ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'activeSince?': type('string'),
        'inactiveSince?': type('string'),
      }),
    )
    .output(type(PendingOrganizationsSchema).array()),
  postEnterprisesIdTokens: oc
    .route({
      method: 'POST',
      path: '/enterprises/{id}/tokens',
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), 'expiration?': type('string') })),
  getEnterprisesIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/organizations',
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': OrganizationFieldsSchema,
        'filter?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9999',
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          ),
      }),
    )
    .output(type(OrganizationSchema).array()),
  putEnterprisesIdOrganizations: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/organizations',
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idOrganization: type('string') }))
    .output(type(OrganizationSchema).array()),
  putEnterprisesIdMembersIdMemberLicensed: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/members/{idMember}/licensed',
      summary: "Update a Member's licensed status",
      description:
        "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MemberSchema),
  putEnterprisesIdMembersIdMemberDeactivated: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/members/{idMember}/deactivated',
      summary: 'Deactivate a Member of an Enterprise.',
      description:
        'Deactivate a Member of an Enterprise.\n\n NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': MemberFieldsSchema,
        'organization_fields?': OrganizationFieldsSchema,
        'board_fields?': BoardFieldsSchema,
      }),
    ),
  putEnterprisesIdAdminsIdMember: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/admins/{idMember}',
      summary: 'Update Member to be admin of Enterprise',
      description:
        'Make Member an admin of Enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdAdminsIdMember: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/admins/{idMember}',
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdOrganizationsIdOrg: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/organizations/{idOrg}',
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
  getEnterprisesIdOrganizationsBulkIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/organizations/bulk/{idOrganizations}',
      summary: 'Bulk accept a set of organizations to an Enterprise.',
      description:
        'Accept an array of organizations to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OrganizationSchema).array(),
        ),
      }),
    ),
  getLabelsId: oc
    .route({
      method: 'GET',
      path: '/labels/{id}',
      summary: 'Get a Label',
      description: 'Get information about a single Label.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': type('string') })),
  putLabelsId: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}',
      summary: 'Update a Label',
      description: 'Update a label by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'name?': type('string'), 'color?': ColorSchema })),
  deleteLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/labels/{id}',
      summary: 'Delete a Label',
      description: 'Delete a label by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  putLabelsIdField: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}/{field}',
      summary: 'Update a field on a label',
      description: 'Update a field on a label.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), field: type("'color' | 'name'"), value: TrelloIDSchema })),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      summary: 'Create a Label',
      description: 'Create a new Label on a Board.',
      successDescription: 'Success',
    })
    .input(type({ name: type('string'), color: ColorSchema, idBoard: type('string') })),
  getListsId: oc
    .route({
      method: 'GET',
      path: '/lists/{id}',
      summary: 'Get a List',
      description: 'Get information about a List',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), 'fields?': type('string') })),
  putListsId: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}',
      summary: 'Update a List',
      description: 'Update the properties of a List',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        'name?': type('string'),
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idBoard?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postLists: oc
    .route({
      method: 'POST',
      path: '/lists',
      summary: 'Create a new List',
      description: 'Create a new List on a Board',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string'),
        idBoard: TrelloIDSchema,
        'idListSource?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
  postListsIdArchiveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{id}/archiveAllCards',
      summary: 'Archive all Cards in List',
      description: 'Archive all cards in a list',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  postListsIdMoveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{id}/moveAllCards',
      summary: 'Move all Cards in List',
      description: 'Move all Cards in a List',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
  putListsIdClosed: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/closed',
      summary: 'Archive or unarchive a list',
      description: 'Archive or unarchive a list',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema })),
  putListsIdIdBoard: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/idBoard',
      summary: 'Move List to Board',
      description: 'Move a List to a different Board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putListsIdField: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/{field}',
      summary: 'Update a field on a List',
      description: 'Rename a list',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        field: type("'name' | 'pos' | 'subscribed'"),
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The new name for the List'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('The new position for the List'),
            type("'top' | 'bottom'").describe('The new position for the List'),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
  getListsIdActions: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/actions',
      summary: 'Get Actions for a List',
      description: 'Get the Actions on a List',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), 'filter?': type('string') })),
  getListsIdBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/board',
      summary: 'Get the Board a List is on',
      description: 'Get the board a list is on',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), 'fields?': type('string') })),
  getListsIdCards: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/cards',
      summary: 'Get Cards in a List',
      description: 'List the cards in a list',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(CardSchema).array()),
  getMembersId: oc
    .route({
      method: 'GET',
      path: '/members/{id}',
      summary: 'Get a Member',
      description: 'Get a member',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        'actions?': type('string'),
        'boards?': type('string'),
        'boardBackgrounds?': type("'all' | 'custom' | 'default' | 'none' | 'premium'"),
        'boardsInvited?': type(
          "'closed' | 'members' | 'open' | 'organization' | 'pinned' | 'public' | 'starred' | 'unpinned'",
        ),
        'boardsInvited_fields?': BoardFieldsSchema,
        'boardStars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cards?': type('string'),
        'customBoardBackgrounds?': type("'all' | 'none'"),
        'customEmoji?': type("'all' | 'none'"),
        'customStickers?': type("'all' | 'none'"),
        'fields?': MemberFieldsSchema,
        'notifications?': type('string'),
        'organizations?': type("'all' | 'members' | 'none' | 'public'"),
        'organization_fields?': OrganizationFieldsSchema,
        'organization_paid_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'organizationsInvited?': type("'all' | 'members' | 'none' | 'public'"),
        'organizationsInvited_fields?': OrganizationFieldsSchema,
        'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'savedSearches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tokens?': type("'all' | 'none'"),
      }),
    )
    .output(MemberSchema),
  putMembersId: oc
    .route({
      method: 'PUT',
      path: '/members/{id}',
      summary: 'Update a Member',
      description: 'Update a Member',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'fullName?': type('string'),
        'initials?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
        'username?': type('string'),
        'bio?': type('string'),
        'avatarSource?': type("'gravatar' | 'none' | 'upload'"),
        'prefs/colorBlind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs/locale?': type('string'),
        'prefs/minutesBetweenSummaries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(MemberSchema),
  getMembersIdField: oc
    .route({
      method: 'GET',
      path: '/members/{id}/{field}',
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(MemberSchema),
  getMembersIdActions: oc
    .route({
      method: 'GET',
      path: '/members/{id}/actions',
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'filter?': type('string') }))
    .output(type(MemberSchema).array()),
  getMembersIdBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds',
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type("'all' | 'custom' | 'default' | 'none' | 'premium'"),
      }),
    )
    .output(type(BoardBackgroundSchema).array()),
  postMembersIdBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardBackgrounds',
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, file: type('File') }))
    .output(type(BoardBackgroundSchema).array()),
  getMembersIdBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds/{idBackground}',
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        'fields?': type("'all' | 'brightness' | 'fullSizeUrl' | 'scaled' | 'tile'"),
      }),
    )
    .output(BoardBackgroundSchema),
  putMembersIdBoardBackgroundsIdBackground: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/boardBackgrounds/{idBackground}',
      summary: "Update a Member's custom Board background",
      description: 'Update a board background',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        'brightness?': type("'dark' | 'light' | 'unknown'"),
        'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BoardBackgroundSchema),
  deleteMembersIdBoardBackgroundsIdBackground: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/boardBackgrounds/{idBackground}',
      summary: "Delete a Member's custom Board background",
      description: 'Delete a board background',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
  getMembersIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars',
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  postMembersIdBoardStars: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardStars',
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(type(BoardStarsSchema).array()),
  getMembersIdBoardStarsIdStar: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .output(BoardStarsSchema),
  putMembersIdBoardStarsIdStar: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema, 'pos?': PosStringOrNumberSchema })),
  deleteMembersIdBoardStarsIdStar: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
  getMembersIdBoards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boards',
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type(
          "'all' | 'closed' | 'members' | 'open' | 'organization' | 'public' | 'starred'",
        ),
        'fields?': BoardFieldsSchema,
        'lists?': type("'all' | 'closed' | 'none' | 'open'"),
        'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization_fields?': OrganizationFieldsSchema,
      }),
    )
    .output(type(BoardSchema).array()),
  getMembersIdBoardsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardsInvited',
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(type(BoardSchema).array()),
  getMembersIdCards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/cards',
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type(
          "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
        ),
      }),
    )
    .output(type(CardSchema).array()),
  getMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds',
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(BoardBackgroundSchema).array()),
  postMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customBoardBackgrounds',
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, file: type('File') }))
    .output(BoardBackgroundSchema),
  getMembersIdCustomBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds/{idBackground}',
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      successDescription: 'Success',
    })
    .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }))
    .output(BoardBackgroundSchema),
  putMembersIdCustomBoardBackgroundsIdBackground: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/customBoardBackgrounds/{idBackground}',
      summary: 'Update custom Board Background of Member',
      description: 'Update a specific custom board background',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        idBackground: TrelloIDSchema,
        'brightness?': type("'dark' | 'light' | 'unknown'"),
        'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BoardBackgroundSchema),
  deleteMembersIdCustomBoardBackgroundsIdBackground: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/customBoardBackgrounds/{idBackground}',
      summary: 'Delete custom Board Background of Member',
      description: 'Delete a specific custom board background',
      successDescription: 'Success',
    })
    .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema })),
  getMembersIdCustomEmoji: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customEmoji',
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomEmojiSchema).array()),
  postMembersIdCustomEmoji: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customEmoji',
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        file: type('File'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(CustomEmojiSchema),
  getMembersIdCustomEmojiIdEmoji: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customEmoji/{idEmoji}',
      summary: "Get a Member's custom Emoji",
      description: "Get a Member's custom Emoji",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idEmoji: TrelloIDSchema,
        'fields?': type("'name' | 'url' | 'all'"),
      }),
    )
    .output(CustomEmojiSchema),
  getMembersIdCustomStickers: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customStickers',
      summary: "Get Member's custom Stickers",
      description: "Get a Member's uploaded stickers",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomStickerSchema).array()),
  postMembersIdCustomStickers: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customStickers',
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, file: type('File') }))
    .output(CustomStickerSchema),
  getMembersIdCustomStickersIdSticker: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customStickers/{idSticker}',
      summary: "Get a Member's custom Sticker",
      description: "Get a Member's custom Sticker",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        'fields?': type("'scaled' | 'url' | 'all'"),
      }),
    )
    .output(CustomStickerSchema),
  deleteMembersIdCustomStickersIdSticker: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/customStickers/{idSticker}',
      summary: "Delete a Member's custom Sticker",
      description: "Delete a Member's custom Sticker",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  getMembersIdNotifications: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notifications',
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': type('string'),
        'read_filter?': type('string'),
        'fields?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'before?': type('string'),
        'since?': type('string'),
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': type('string'),
      }),
    )
    .output(type(NotificationSchema).array()),
  getMembersIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizations',
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type("'all' | 'members' | 'none' | 'public'"),
        'fields?': OrganizationFieldsSchema,
        'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(OrganizationSchema).array()),
  getMembersIdOrganizationsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizationsInvited',
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(type(OrganizationSchema).array()),
  getMembersIdSavedSearches: oc
    .route({
      method: 'GET',
      path: '/members/{id}/savedSearches',
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(SavedSearchSchema).array()),
  postMembersIdSavedSearches: oc
    .route({
      method: 'POST',
      path: '/members/{id}/savedSearches',
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        name: type('string'),
        query: type('string'),
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(SavedSearchSchema),
  getMembersIdSavedSearchesIdSearch: oc
    .route({
      method: 'GET',
      path: '/members/{id}/savedSearches/{idSearch}',
      summary: 'Get a saved search',
      description: 'Get a saved search',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), idSearch: type('string') }))
    .output(SavedSearchSchema),
  putMembersIdSavedSearchesIdSearch: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/savedSearches/{idSearch}',
      summary: 'Update a saved search',
      description: 'Update a saved search',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        idSearch: type('string'),
        'name?': type('string'),
        'query?': type('string'),
        'pos?': type('string'),
      }),
    )
    .output(SavedSearchSchema),
  deleteMembersIdSavedSearchesIdSearch: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/savedSearches/{idSearch}',
      summary: 'Delete a saved search',
      description: 'Delete a saved search',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), idSearch: type('string') })),
  getMembersIdTokens: oc
    .route({
      method: 'GET',
      path: '/members/{id}/tokens',
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TokenSchema).array()),
  postMembersIdAvatar: oc
    .route({
      method: 'POST',
      path: '/members/{id}/avatar',
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), file: type('File') })),
  postMembersIdOneTimeMessagesDismissed: oc
    .route({
      method: 'POST',
      path: '/members/{id}/oneTimeMessagesDismissed',
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getMembersIdNotificationChannelSettings: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notificationChannelSettings',
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      successDescription: 'Success',
    })
    .input(type({ id: type(TrelloIDSchema).or('string') }))
    .output(type(NotificationChannelSettingsSchema).array()),
  putMembersIdNotificationChannelSettings: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/notificationChannelSettings',
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Blocked key or array of blocked keys.'),
      }),
    )
    .output(NotificationChannelSettingsSchema),
  getMembersIdNotificationChannelSettingsChannel: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notificationChannelSettings/{channel}',
      summary: 'Get blocked notification keys of Member on this channel',
      description: 'Get blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema }))
    .output(NotificationChannelSettingsSchema),
  putMembersIdNotificationChannelSettingsChannel: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/notificationChannelSettings/{channel}',
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Singular key or array of notification keys'),
      }),
    )
    .output(NotificationChannelSettingsSchema),
  putMembersIdNotificationChannelSettingsChannelBlockedKeys: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/notificationChannelSettings/{channel}/{blockedKeys}',
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    )
    .output(NotificationChannelSettingsSchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      summary: 'Get a Notification',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'board_fields?': BoardFieldsSchema,
        'card?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_fields?': CardFieldsSchema,
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': NotificationFieldsSchema,
        'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': MemberFieldsSchema,
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': MemberFieldsSchema,
        'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization_fields?': OrganizationFieldsSchema,
      }),
    )
    .output(NotificationSchema),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      summary: "Update a Notification's read status",
      description: 'Update the read status of a notification',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(NotificationSchema),
  getNotificationsIdField: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/{field}',
      summary: 'Get a field of a Notification',
      description: 'Get a specific property of a notification',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(NotificationSchema),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      summary: 'Mark all Notifications as read',
      description: 'Mark all notifications as read',
      successDescription: 'Success',
    })
    .input(
      type({
        'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(TrelloIDSchema).array(),
          ),
        ),
      }),
    )
    .output(NotificationSchema),
  putNotificationsIdUnread: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}/unread',
      summary: "Update Notification's read status",
      description: "Update Notification's read status",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'value?': type('string') }))
    .output(NotificationSchema),
  getNotificationsIdBoard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/board',
      summary: 'Get the Board a Notification is on',
      description: 'Get the board a notification is associated with',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(BoardSchema),
  getNotificationsIdCard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/card',
      summary: 'Get the Card a Notification is on',
      description: 'Get the card a notification is associated with',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': CardFieldsSchema }))
    .output(CardSchema),
  getNotificationsIdList: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/list',
      summary: 'Get the List a Notification is on',
      description: 'Get the list a notification is associated with',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': ListFieldsSchema }))
    .output(TrelloListSchema),
  getNotificationsIdMember: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/member',
      summary: 'Get the Member a Notification is about (not the creator)',
      description: 'Get the member (not the creator) a notification is about',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema),
  getNotificationsIdMemberCreator: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/memberCreator',
      summary: 'Get the Member who created the Notification',
      description: 'Get the member who created the notification',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema),
  getNotificationsIdOrganization: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/organization',
      summary: "Get a Notification's associated Organization",
      description: 'Get the organization a notification is associated with',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(OrganizationSchema),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      summary: 'Create a new Organization',
      description: 'Create a new Workspace',
      successDescription: 'Success',
    })
    .input(
      type({
        displayName: type('string'),
        'desc?': type('string'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'website?': type('string.url'),
      }),
    )
    .output(OrganizationSchema),
  getOrganizationsId: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}',
      summary: 'Get an Organization',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(OrganizationSchema),
  putOrganizationsId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}',
      summary: 'Update an Organization',
      description: 'Update an organization',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'name?': type('string'),
        'displayName?': type('string'),
        'desc?': type('string'),
        'website?': type('string'),
        'prefs/associatedDomain?': type('string'),
        'prefs/externalMembersDisabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'prefs/googleAppsVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'prefs/boardVisibilityRestrict/org?': type('string'),
        'prefs/boardVisibilityRestrict/private?': type('string'),
        'prefs/boardVisibilityRestrict/public?': type('string'),
        'prefs/orgInviteRestrict?': type('string'),
        'prefs/permissionLevel?': type('string'),
      }),
    )
    .output(OrganizationSchema),
  deleteOrganizationsId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}',
      summary: 'Delete an Organization',
      description: 'Delete an Organization',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getOrganizationsIdField: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/{field}',
      summary: 'Get field on Organization',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema),
  getOrganizationsIdActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/actions',
      summary: 'Get Actions for Organization',
      description: 'List the actions on a Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(ActionSchema).array()),
  getOrganizationsIdBoards: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/boards',
      summary: 'Get Boards in an Organization',
      description: 'List the boards in a Workspace',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type("'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'"),
        'fields?': BoardFieldsSchema,
      }),
    )
    .output(type(BoardSchema).array()),
  getOrganizationsIdExports: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/exports',
      summary: "Retrieve Organization's Exports",
      description: 'Retrieve the exports that exist for the given organization',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(ExportSchema).array()),
  postOrganizationsIdExports: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/exports',
      summary: 'Create Export for Organizations',
      description: 'Kick off CSV export for an organization',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ExportSchema),
  getOrganizationsIdMembers: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/members',
      summary: 'Get the Members of an Organization',
      description: 'List the members in a Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(MemberSchema).array()),
  putOrganizationsIdMembers: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members',
      summary: "Update an Organization's Members",
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        email: type('string.email'),
        fullName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': type("'admin' | 'normal'"),
      }),
    ),
  getOrganizationsIdMemberships: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/memberships',
      summary: 'Get Memberships of an Organization',
      description: 'List the memberships of a Workspace',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': type("'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'"),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(MembershipsSchema).array()),
  getOrganizationsIdMembershipsIdMembership: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/memberships/{idMembership}',
      summary: 'Get a Membership of an Organization',
      description: 'Get a single Membership for an Organization',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MembershipsSchema),
  getOrganizationsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/pluginData',
      summary: 'Get the pluginData Scoped to Organization',
      description: 'Get organization scoped pluginData on this Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(type(PluginDataSchema).array()),
  getOrganizationsIdTags: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/tags',
      summary: 'Get Tags of an Organization',
      description: "List the organization's collections",
      successDescription: 'Success',
    })
    .input(type({ id: type('string').or(TrelloIDSchema) }))
    .output(type(TagSchema).array()),
  postOrganizationsIdTags: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/tags',
      summary: 'Create a Tag in Organization',
      description: 'Create a Tag in an Organization',
      successDescription: 'Success',
    })
    .input(type({ id: type('string').or(TrelloIDSchema) }))
    .output(TagSchema),
  putOrganizationsIdMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Update a Member of an Organization',
      description: 'Add a member to a Workspace or update their member type.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMember: type('string').or(TrelloIDSchema),
        type: type("'admin' | 'normal'"),
      }),
    )
    .output(MemberSchema),
  deleteOrganizationsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Remove a Member from an Organization',
      description: 'Remove a member from a Workspace',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
        idMember: TrelloIDSchema,
      }),
    ),
  putOrganizationsIdMembersIdMemberDeactivated: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members/{idMember}/deactivated',
      summary: 'Deactivate or reactivate a member of an Organization',
      description: 'Deactivate or reactivate a member of a Workspace',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        idMember: type(TrelloIDSchema).or('string'),
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postOrganizationsIdLogo: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/logo',
      summary: 'Update logo for an Organization',
      description: 'Set the logo image for a Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, 'file?': type('File') }))
    .output(OrganizationSchema),
  deleteOrganizationsIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/logo',
      summary: 'Delete Logo for Organization',
      description: 'Delete a the logo from a Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  deleteOrganizationsIdMembersIdMemberAll: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}/all',
      summary: 'Remove a Member from an Organization and all Organization Boards',
      description: 'Remove a member from a Workspace and from all Workspace boards',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteOrganizationsIdPrefsAssociatedDomain: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/associatedDomain',
      summary: 'Remove the associated Google Apps domain from a Workspace',
      description: 'Remove the associated Google Apps domain from a Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  deleteOrganizationsIdPrefsOrgInviteRestrict: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/orgInviteRestrict',
      summary: 'Delete the email domain restriction on who can be invited to the Workspace',
      description: 'Remove the email domain restriction on who can be invited to the Workspace',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  deleteOrganizationsIdTagsIdTag: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/tags/{idTag}',
      summary: "Delete an Organization's Tag",
      description: "Delete an organization's tag",
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), idTag: type('string') })),
  getOrganizationsIdNewBillableGuestsIdBoard: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/newBillableGuests/{idBoard}',
      summary: 'Get Organizations new billable guests',
      description: 'Used to check whether the given board has new billable guests on it.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}/',
      summary: 'Get a Plugin',
      description: 'Get plugins',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(PluginSchema),
  putPluginsId: oc
    .route({
      method: 'PUT',
      path: '/plugins/{id}/',
      summary: 'Update a Plugin',
      description: 'Update a Plugin',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(PluginSchema),
  postPluginsIdPluginListings: oc
    .route({
      method: 'POST',
      path: '/plugins/{idPlugin}/listings',
      summary: 'Create a Listing for Plugin',
      description: 'Create a new listing for a given locale for your Power-Up',
      successDescription: 'Success',
    })
    .input(
      type({
        idPlugin: TrelloIDSchema,
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    )
    .output(PluginListingSchema),
  getPluginsIdComplianceMemberPrivacy: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}/compliance/memberPrivacy',
      summary: "Get Plugin's Member privacy compliance",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  putPluginsIdPluginListingsIdListing: oc
    .route({
      method: 'PUT',
      path: '/plugins/{idPlugin}/listings/{idListing}',
      summary: "Updating Plugin's Listing",
      description: 'Update an existing listing for your Power-Up',
      successDescription: 'Success',
    })
    .input(
      type({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        'description?': type('string').describe('The description to show for the given locale'),
        'locale?': type('string').describe('The locale that this listing should be displayed for.'),
        'overview?': type('string').describe('The overview to show for the given locale.'),
        'name?': type('string').describe('The name to use for the given locale.'),
      }),
    )
    .output(PluginListingSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      summary: 'Search Trello',
      description: "Find what you're looking for in Trello",
      successDescription: 'Success',
    })
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16834 || ctx.mustBe('at most 16834 characters'),
          ),
        'idBoards?': type("'mine'").or(TrelloIDSchema),
        'idOrganizations?': type('string'),
        'idCards?': type('string'),
        'modelTypes?': type('string'),
        'board_fields?': type('string'),
        'boards_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'board_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'card_fields?': type('string'),
        'cards_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'cards_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number <= 100'),
        'card_board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'card_attachments?': type('string'),
        'organization_fields?': type('string'),
        'organizations_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'member_fields?': type('string'),
        'members_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(type(type(MemberSchema).or(CardSchema)).or(BoardSchema)).or(OrganizationSchema),
      ).array(),
    ),
  getSearchMembers: oc
    .route({
      method: 'GET',
      path: '/search/members/',
      summary: 'Search for Members',
      description: 'Search for Trello members.',
      successDescription: 'Success',
    })
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16394 || ctx.mustBe('at most 16394 characters'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 20',
          ),
        'idBoard?': TrelloIDSchema,
        'idOrganization?': TrelloIDSchema,
        'onlyOrgMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(MemberSchema).array()),
  getTokensToken: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}',
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        'fields?': TokenFieldsSchema,
        'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TokenSchema),
  getTokensTokenMember: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member',
      summary: "Get Token's Member",
      description: "Retrieve information about a token's owner by token.",
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), 'fields?': MemberFieldsSchema }))
    .output(MemberSchema),
  getTokensTokenWebhooks: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks',
      summary: 'Get Webhooks for Token',
      description: 'Retrieve all webhooks created with a Token.',
      successDescription: 'Success',
    })
    .input(type({ token: type('string') }))
    .output(type(WebhookSchema).array()),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        'description?': type('string'),
        callbackURL: type('string.url'),
        idModel: TrelloIDSchema,
      }),
    )
    .output(WebhookSchema),
  getTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      summary: 'Get a Webhook belonging to a Token',
      description: 'Retrieve a webhook created with a Token.',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), idWebhook: TrelloIDSchema }))
    .output(WebhookSchema),
  putTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'PUT',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      summary: 'Update a Webhook created by Token',
      description: 'Update a Webhook created by Token',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        idWebhook: TrelloIDSchema,
        'description?': type('string'),
        'callbackURL?': type('string.url'),
        'idModel?': TrelloIDSchema,
      }),
    ),
  deleteTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      summary: 'Delete a Webhook created by Token',
      description: 'Delete a webhook created with given token.',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), idWebhook: TrelloIDSchema })),
  deleteTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/',
      summary: 'Delete a Token',
      description: 'Delete a token.',
      successDescription: 'Success',
    })
    .input(type({ token: type('string') })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks/',
      summary: 'Create a Webhook',
      description: 'Create a new webhook.',
      successDescription: 'Success',
    })
    .input(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        callbackURL: type('string.url'),
        idModel: TrelloIDSchema,
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(WebhookSchema),
  getWebhooksId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}',
      summary: 'Get a Webhook',
      description:
        "Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.",
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema }))
    .output(WebhookSchema),
  putWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{id}',
      summary: 'Update a Webhook',
      description: 'Update a webhook by ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'callbackURL?': type('string.url'),
        'idModel?': TrelloIDSchema,
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}',
      summary: 'Delete a Webhook',
      description: 'Delete a webhook by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: TrelloIDSchema })),
  getWebhooksIdField: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}/{field}',
      summary: 'Get a field on a Webhook',
      description: 'Get a field on a Webhook',
      successDescription: 'Success',
    })
    .input(
      type({
        id: TrelloIDSchema,
        field: type(
          "'active' | 'callbackURL' | 'description' | 'idModel' | 'consecutiveFailures' | 'firstConsecutiveFailDate'",
        ),
      }),
    ),
}
