import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        id: TrelloIDSchema,
        display: z.stringbool().default(true).exactOptional(),
        entities: z.stringbool().default(false).exactOptional(),
        fields: z.string().default('all').exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, text: z.string() })),
  deleteActionsId: oc
    .route({
      method: 'DELETE',
      path: '/actions/{id}',
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getActionsIdField: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/{field}',
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema),
  getActionsIdBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/board',
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.exactOptional() }))
    .output(BoardSchema),
  getActionsIdCard: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/card',
      summary: 'Get the Card for an Action',
      description: 'Get the card for an action',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }),
    )
    .output(CardSchema),
  getActionsIdList: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/list',
      summary: 'Get the List for an Action',
      description: 'Get the List for an Action',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }),
    )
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
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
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
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(MemberSchema),
  getActionsIdOrganization: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/organization',
      summary: 'Get the Organization of an Action',
      description: 'Get the Organization of an Action',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  putActionsIdText: oc
    .route({
      method: 'PUT',
      path: '/actions/{id}/text',
      summary: 'Update a Comment Action',
      description: 'Update a comment action\n',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.string() })),
  getActionsIdActionReactions: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactions',
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idAction: TrelloIDSchema,
        member: z.stringbool().default(true).exactOptional(),
        emoji: z.stringbool().default(true).exactOptional(),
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
      z.object({
        idAction: TrelloIDSchema,
        shortName: z
          .string()
          .meta({
            description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
          })
          .exactOptional(),
        skinVariation: z
          .string()
          .meta({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
        native: z
          .string()
          .meta({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' })
          .exactOptional(),
        unified: z
          .string()
          .meta({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' })
          .exactOptional(),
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
      z.object({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
        member: z.stringbool().default(true).exactOptional(),
        emoji: z.stringbool().default(true).exactOptional(),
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
    .input(z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
  getActionsIdActionReactionsSummary: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactionsSummary',
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      successDescription: 'Success',
    })
    .input(z.object({ idAction: TrelloIDSchema })),
  getApplicationsKeyCompliance: oc
    .route({
      method: 'GET',
      path: '/applications/{key}/compliance',
      summary: "Get Application's compliance data",
      successDescription: 'Success',
    })
    .input(z.object({ key: z.string() })),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      summary: 'Batch Requests',
      description: 'Make up to 10 GET requests in a single, batched API call.',
      successDescription: 'Success',
    })
    .input(z.object({ urls: z.string() })),
  getBoardsIdMemberships: oc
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
    ),
  deleteBoardsId: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}',
      summary: 'Delete a Board',
      description: 'Delete a board.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getBoardsIdField: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/{field}',
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), field: z.string() })),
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
    ),
  getBoardsBoardIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/boards/{boardId}/boardStars',
      summary: 'Get boardStars on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ boardId: z.string(), filter: z.string().default('mine').exactOptional() }))
    .output(z.array(z.xor([BoardStarsSchema]))),
  getBoardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/checklists',
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getBoardsIdCards: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/cards',
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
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
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomFieldSchema)),
  getBoardsIdLabels: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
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
    .input(z.object({ id: z.string(), name: z.string(), color: z.string() })),
  getBoardsIdLists: oc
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
    .output(z.array(TrelloListSchema)),
  postBoardsIdLists: oc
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
    .output(TrelloListSchema),
  getBoardsIdListsFilter: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/lists/{filter}',
      summary: 'Get filtered Lists on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, filter: ViewFilterSchema })),
  getBoardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/members',
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  putBoardsIdMembers: oc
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
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        type: z.enum(['admin', 'normal', 'observer']),
        allowBillableGuest: z.stringbool().default(false).exactOptional(),
      }),
    ),
  deleteBoardsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/members/{idMember}',
      summary: 'Remove Member from Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putBoardsIdMembershipsIdMembership: oc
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
    ),
  putBoardsIdMyPrefsEmailPosition: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/emailPosition',
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.enum(['bottom', 'top']) })),
  putBoardsIdMyPrefsIdEmailList: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/idEmailList',
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putBoardsIdMyPrefsShowSidebar: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/showSidebar',
      summary: 'Update showSidebar Pref on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.stringbool() })),
  putBoardsIdMyPrefsShowSidebarActivity: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/showSidebarActivity',
      summary: 'Update showSidebarActivity Pref on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.stringbool() })),
  putBoardsIdMyPrefsShowSidebarBoardActions: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/showSidebarBoardActions',
      summary: 'Update showSidebarBoardActions Pref on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.stringbool() })),
  putBoardsIdMyPrefsShowSidebarMembers: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/showSidebarMembers',
      summary: 'Update showSidebarMembers Pref on a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.stringbool() })),
  postBoards: oc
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
    ),
  postBoardsIdCalendarKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/calendarKey/generate',
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  postBoardsIdEmailKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/emailKey/generate',
      summary: 'Create a emailKey for a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  postBoardsIdIdTags: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/idTags',
      summary: 'Create a Tag for a Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  postBoardsIdMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/markAsViewed',
      summary: 'Mark Board as viewed',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getBoardsIdBoardPlugins: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/boardPlugins',
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(PluginSchema)),
  postBoardsIdBoardPlugins: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/boardPlugins',
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema.exactOptional() })),
  deleteBoardsIdBoardPluginsIdPlugin: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/boardPlugins/{idPlugin}',
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
  getBoardsIdPlugins: oc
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
    .output(ExportSchema),
  getBoardsIdExportsIdExport: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema),
  deleteBoardsIdExportsIdExport: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsIdExportDownload: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}/download',
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
    })
    .input(z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsMostRecent: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/mostRecent',
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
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
      z.object({
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32().min(0),
            ),
          ])
          .exactOptional(),
        due: z.iso.date().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.stringbool().exactOptional(),
        idList: TrelloIDSchema,
        idMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([TrelloIDSchema])),
          )
          .exactOptional(),
        idLabels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([TrelloIDSchema])),
          )
          .exactOptional(),
        urlSource: z.url().exactOptional(),
        fileSource: z.file().exactOptional(),
        mimeType: z.string().exactOptional(),
        idCardSource: TrelloIDSchema.exactOptional(),
        keepFromSource: z
          .enum([
            'all',
            'attachments',
            'checklists',
            'comments',
            'customFields',
            'due',
            'start',
            'labels',
            'members',
            'start',
            'stickers',
          ])
          .default('all')
          .exactOptional(),
        address: z.string().exactOptional(),
        locationName: z.string().exactOptional(),
        coordinates: z.string().exactOptional(),
        cardRole: z.enum(['separator', 'board', 'mirror', 'link']).nullable().exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        fields: z.string().exactOptional(),
        actions: z.string().exactOptional(),
        attachments: z
          .union([z.literal('cover'), z.stringbool()])
          .default(false)
          .exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.stringbool().default(false).exactOptional(),
        member_fields: z.string().exactOptional(),
        membersVoted: z.stringbool().default(false).exactOptional(),
        memberVoted_fields: z.string().exactOptional(),
        checkItemStates: z.stringbool().default(false).exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.stringbool().default(false).exactOptional(),
        board_fields: z.string().exactOptional(),
        list: z.stringbool().default(false).exactOptional(),
        pluginData: z.stringbool().default(false).exactOptional(),
        stickers: z.stringbool().default(false).exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        customFieldItems: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        idMembers: TrelloIDSchema.exactOptional(),
        idAttachmentCover: TrelloIDSchema.exactOptional(),
        idList: TrelloIDSchema.exactOptional(),
        idLabels: TrelloIDSchema.exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
          ])
          .exactOptional(),
        due: z.iso.date().nullable().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.stringbool().exactOptional(),
        subscribed: z.stringbool().exactOptional(),
        address: z.string().exactOptional(),
        locationName: z.string().exactOptional(),
        coordinates: z.string().exactOptional(),
        cover: z
          .object({
            value: z
              .object({
                color: z
                  .enum([
                    'pink',
                    'yellow',
                    'lime',
                    'blue',
                    'black',
                    'orange',
                    'red',
                    'purple',
                    'sky',
                    'green',
                  ])
                  .meta({
                    description:
                      'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                    examples: ['pink'],
                  })
                  .exactOptional(),
                brightness: z
                  .enum(['dark', 'light'])
                  .meta({
                    description:
                      'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                  })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({
                    description:
                      'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  getCardsIdField: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/{field}',
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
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
      z.object({
        id: TrelloIDSchema,
        filter: z.string().default('commentCard, updateCard:idList').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(19),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(z.array(ActionSchema)),
  getCardsIdAttachments: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments',
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
        filter: z.string().default('false').exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema]))),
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        file: z.file().exactOptional(),
        mimeType: z.string().exactOptional(),
        url: z.string().exactOptional(),
        setCover: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema]))),
  getCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.union([AttachmentFieldsSchema])),
              )
              .default(['all']),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.xor([AttachmentSchema]))),
  deleteCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
  getCardsIdBoard: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/board',
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() })),
  getCardsIdCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checkItemStates',
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() })),
  getCardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checklists',
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
          .exactOptional(),
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum(['all', 'name', 'nameData', 'pos', 'state', 'type'])
          .default('all')
          .exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
        pos: z.string().exactOptional(),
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
    .input(
      z.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: z
          .string()
          .default('name,nameData,pos,state,due,dueReminder,idMember')
          .exactOptional(),
      }),
    ),
  putCardsIdCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/checkItem/{idCheckItem}',
      summary: 'Update a checkItem on a Card',
      description: 'Update an item in a checklist on a card.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        name: z.string().exactOptional(),
        state: z.enum(['complete', 'incomplete']).exactOptional(),
        idChecklist: TrelloIDSchema.exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  getCardsIdList: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/list',
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() })),
  getCardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/members',
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
  getCardsIdMembersVoted: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/membersVoted',
      summary: 'Get Members who have voted on a Card',
      description: 'Get the members who have voted on a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
  postCardsIdMembersVoted: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/membersVoted',
      summary: 'Add Member vote to Card',
      description: 'Vote on the card for a given member.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getCardsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/pluginData',
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getCardsIdStickers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/stickers',
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() })),
  postCardsIdStickers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/stickers',
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        image: z.string(),
        top: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        left: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        zIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        rotate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0).max(360),
          )
          .default(0)
          .exactOptional(),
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
    .input(
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
      }),
    ),
  putCardsIdStickersIdSticker: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/stickers/{idSticker}',
      summary: 'Update a Sticker on a Card',
      description: 'Update a sticker on a card',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        left: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        zIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        rotate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0).max(360),
          )
          .default(0)
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  putCardsIdActionsIdActionComments: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: z.string() })),
  deleteCardsIdActionsIdActionComments: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
  putCardsIdCardCustomFieldIdCustomFieldItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/customField/{idCustomField}/item',
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      successDescription: 'Success',
    })
    .input(z.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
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
      z.object({
        customFieldItems: z
          .array(
            z.object({
              idCustomField: z
                .any()
                .meta({
                  description: 'The ID of the Custom Field',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                })
                .exactOptional(),
              value: z
                .object({
                  text: z.string().exactOptional(),
                  checked: z.boolean().exactOptional(),
                  date: z.iso
                    .datetime({ offset: true })
                    .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({ examples: ['2154'] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                })
                .exactOptional(),
              idValue: z
                .any()
                .meta({
                  description:
                    'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          })
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomFieldItemsSchema)),
  postCardsIdActionsComments: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/actions/comments',
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, text: z.string() }))
    .output(ActionSchema),
  postCardsIdIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idLabels',
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() })),
  postCardsIdIdMembers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idMembers',
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() })),
  postCardsIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/labels',
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, color: z.string(), name: z.string().exactOptional() })),
  postCardsIdMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/markAssociatedNotificationsRead',
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  deleteCardsIdIdLabelsIdLabel: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idLabels/{idLabel}',
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
  deleteCardsIdIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idMembers/{idMember}',
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteCardsIdMembersVotedIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/membersVoted/{idMember}',
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
        pos: PosStringOrNumberSchema.exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      summary: 'Create a Checklist',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: TrelloIDSchema,
        name: z.string().min(1).max(16384).exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
        fields: z.string().default('all').exactOptional(),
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
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
      }),
    ),
  deleteChecklistsId: oc
    .route({
      method: 'DELETE',
      path: '/checklists/{id}',
      summary: 'Delete a Checklist',
      description: 'Delete a checklist',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getChecklistsIdField: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/{field}',
      summary: 'Get field on a Checklist',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) })),
  putChecklistsIdField: oc
    .route({
      method: 'PUT',
      path: '/checklists/{id}/{field}',
      summary: 'Update field on a Checklist',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum(['name', 'pos']),
        value: z.union([PosStringOrNumberSchema, TrelloIDSchema]),
      }),
    ),
  getChecklistsIdBoard: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/board',
      summary: 'Get the Board the Checklist is on',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.enum(['all', 'name']).default('all').exactOptional(),
      }),
    ),
  getChecklistsIdCards: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/cards',
      summary: 'Get the Card a Checklist is on',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getChecklistsIdCheckItems: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/checkItems',
      summary: 'Get Checkitems on a Checklist',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().min(1).max(16384),
        pos: PosStringOrNumberSchema.default('bottom').exactOptional(),
        checked: z.stringbool().default(false).exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  postCustomFields: oc
    .route({
      method: 'POST',
      path: '/customFields',
      summary: 'Create a new Custom Field on a Board',
      description: 'Create a new Custom Field on a board.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idModel: TrelloIDSchema.meta({
          description:
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        }),
        modelType: z
          .literal('board')
          .meta({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
        name: z.string().meta({ description: 'The name of the Custom Field' }),
        type: z
          .enum(['checkbox', 'list', 'number', 'text', 'date'])
          .meta({ description: 'The type of Custom Field to create.' }),
        options: z.string().meta({ description: 'If the type is `checkbox` ' }).exactOptional(),
        pos: PosStringOrNumberSchema.meta({ description: '' }),
        display_cardFront: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether this Custom Field should be shown on the front of Cards' })
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema }))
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().meta({ description: 'The name of the Custom Field' }).exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        'display/cardFront': z
          .boolean()
          .meta({ description: 'Whether to display this custom field on the front of cards' })
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  getCustomFieldsIdOptions: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options',
      summary: 'Get Options of Custom Field drop down',
      description: 'Get the options of a drop down Custom Field',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  postCustomFieldsIdOptions: oc
    .route({
      method: 'POST',
      path: '/customFields/{id}/options',
      summary: 'Add Option to Custom Field dropdown',
      description: 'Add an option to a dropdown Custom Field',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  getCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Get Option of Custom Field dropdown',
      description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'DELETE',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Delete Option of Custom Field dropdown',
      description: 'Delete an option from a Custom Field dropdown.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  getEmoji: oc
    .route({
      method: 'GET',
      path: '/emoji',
      summary: 'List available Emoji',
      description: 'List available Emoji',
      successDescription: 'Success',
    })
    .input(
      z.object({
        locale: z.string().exactOptional(),
        spritesheets: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('all').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username')
          .exactOptional(),
        member_filter: z.string().default('none').exactOptional(),
        member_sort: z.string().exactOptional(),
        member_sortBy: z.string().default('none').exactOptional(),
        member_sortOrder: z.string().default('id').exactOptional(),
        member_startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        member_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('none').exactOptional(),
        organization_paid_accounts: z.stringbool().default(false).exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(EnterpriseAuditLogSchema)),
  getEnterprisesIdAdmins: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/admins',
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('fullName, userName').exactOptional(),
      }),
    )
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
      z.object({
        id: TrelloIDSchema,
        authenticate: z.stringbool().default(false).exactOptional(),
        confirmationAccepted: z.stringbool().default(false).exactOptional(),
        returnUrl: z.url().nullable().default(null).exactOptional(),
        tosAccepted: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ signupUrl: z.string().exactOptional() })),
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
      z.object({
        id: TrelloIDSchema,
        licensed: z.stringbool().default(false).exactOptional(),
        deactivated: z.stringbool().default(false).exactOptional(),
        collaborator: z.stringbool().default(false).exactOptional(),
        managed: z.stringbool().exactOptional(),
        admin: z.stringbool().default(false).exactOptional(),
        activeSince: z.string().default('none').exactOptional(),
        inactiveSince: z.string().default('none').exactOptional(),
        search: z.string().default('none').exactOptional(),
        cursor: z.string().default('none').exactOptional(),
      }),
    )
    .output(z.array(MembershipSchema)),
  getEnterprisesIdMembers: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members',
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        filter: z.string().nullable().exactOptional(),
        sort: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z
          .enum(['ascending', 'descending', 'asc', 'desc'])
          .nullable()
          .default(null)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(9999),
          )
          .exactOptional(),
        count: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
    )
    .output(z.array(MemberSchema)),
  getEnterprisesIdMembersIdMember: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members/{idMember}',
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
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
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([OrganizationSchema])),
        ),
      }),
    )
    .output(z.array(z.union([TransferrableOrganizationSchema]))),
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
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([OrganizationSchema])),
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
      z.object({
        id: TrelloIDSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    )
    .output(z.array(PendingOrganizationsSchema)),
  postEnterprisesIdTokens: oc
    .route({
      method: 'POST',
      path: '/enterprises/{id}/tokens',
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), expiration: z.string().default('none').exactOptional() })),
  getEnterprisesIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/organizations',
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(9999),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema)),
  putEnterprisesIdOrganizations: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/organizations',
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idOrganization: z.string() }))
    .output(z.array(z.union([OrganizationSchema]))),
  putEnterprisesIdMembersIdMemberLicensed: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/members/{idMember}/licensed',
      summary: "Update a Member's licensed status",
      description:
        "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: z.stringbool() }))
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
      z.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: z.stringbool(),
        fields: MemberFieldsSchema.default(
          'avatarHash, fullName, initials, username',
        ).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdAdminsIdMember: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/admins/{idMember}',
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdOrganizationsIdOrg: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/organizations/{idOrg}',
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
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
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([OrganizationSchema])),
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
    .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() })),
  putLabelsId: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}',
      summary: 'Update a Label',
      description: 'Update a label by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        color: ColorSchema.exactOptional(),
      }),
    ),
  deleteLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/labels/{id}',
      summary: 'Delete a Label',
      description: 'Delete a label by ID.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  putLabelsIdField: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}/{field}',
      summary: 'Update a field on a label',
      description: 'Update a field on a label.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), field: z.enum(['color', 'name']), value: TrelloIDSchema })),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      summary: 'Create a Label',
      description: 'Create a new Label on a Board.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string(), color: ColorSchema, idBoard: z.string() })),
  getListsId: oc
    .route({
      method: 'GET',
      path: '/lists/{id}',
      summary: 'Get a List',
      description: 'Get information about a List',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        fields: z.string().default('name,closed,idBoard,pos').exactOptional(),
      }),
    ),
  putListsId: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}',
      summary: 'Update a List',
      description: 'Update the properties of a List',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
        subscribed: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string(),
        idBoard: TrelloIDSchema,
        idListSource: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  postListsIdMoveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{id}/moveAllCards',
      summary: 'Move all Cards in List',
      description: 'Move all Cards in a List',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
  putListsIdClosed: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/closed',
      summary: 'Archive or unarchive a list',
      description: 'Archive or unarchive a list',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema.exactOptional() })),
  putListsIdIdBoard: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/idBoard',
      summary: 'Move List to Board',
      description: 'Move a List to a different Board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putListsIdField: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/{field}',
      summary: 'Update a field on a List',
      description: 'Rename a list',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum(['name', 'pos', 'subscribed']),
        value: z
          .union([
            z.string().meta({ description: 'The new name for the List' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'The new position for the List' }),
            z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
            z.stringbool(),
          ])
          .exactOptional(),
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
    .input(z.object({ id: z.string(), filter: z.string().exactOptional() })),
  getListsIdBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/board',
      summary: 'Get the Board a List is on',
      description: 'Get the board a list is on',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), fields: z.string().default('all').exactOptional() })),
  getListsIdCards: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/cards',
      summary: 'Get Cards in a List',
      description: 'List the cards in a list',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CardSchema)),
  getMembersId: oc
    .route({
      method: 'GET',
      path: '/members/{id}',
      summary: 'Get a Member',
      description: 'Get a member',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        actions: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        boardBackgrounds: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('none')
          .exactOptional(),
        boardsInvited: z
          .enum([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ])
          .exactOptional(),
        boardsInvited_fields: BoardFieldsSchema.default(
          'name,closed,idOrganization,pinned',
        ).exactOptional(),
        boardStars: z.stringbool().default(false).exactOptional(),
        cards: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
        customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
        customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
        fields: MemberFieldsSchema.default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        organization_paid_account: z.stringbool().default(false).exactOptional(),
        organizationsInvited: z
          .enum(['all', 'members', 'none', 'public'])
          .default('none')
          .exactOptional(),
        organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
        savedSearches: z.stringbool().default(false).exactOptional(),
        tokens: z.enum(['all', 'none']).default('none').exactOptional(),
      }),
    )
    .output(z.xor([MemberSchema])),
  putMembersId: oc
    .route({
      method: 'PUT',
      path: '/members/{id}',
      summary: 'Update a Member',
      description: 'Update a Member',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fullName: z.string().exactOptional(),
        initials: z.string().min(1).max(4).exactOptional(),
        username: z.string().exactOptional(),
        bio: z.string().exactOptional(),
        avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
        'prefs/colorBlind': z.stringbool().exactOptional(),
        'prefs/locale': z.string().exactOptional(),
        'prefs/minutesBetweenSummaries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.xor([MemberSchema])),
  getMembersIdField: oc
    .route({
      method: 'GET',
      path: '/members/{id}/{field}',
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(z.xor([MemberSchema])),
  getMembersIdActions: oc
    .route({
      method: 'GET',
      path: '/members/{id}/actions',
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, filter: z.string().exactOptional() }))
    .output(z.array(z.xor([MemberSchema]))),
  getMembersIdBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds',
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('all')
          .exactOptional(),
      }),
    )
    .output(z.array(z.xor([BoardBackgroundSchema]))),
  postMembersIdBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardBackgrounds',
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
    .output(z.array(z.xor([BoardBackgroundSchema]))),
  getMembersIdBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds/{idBackground}',
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        fields: z
          .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
          .default('all')
          .exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
  getMembersIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars',
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  postMembersIdBoardStars: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardStars',
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(z.array(BoardStarsSchema)),
  getMembersIdBoardStarsIdStar: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .output(BoardStarsSchema),
  putMembersIdBoardStarsIdStar: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idStar: TrelloIDSchema,
        pos: PosStringOrNumberSchema.exactOptional(),
      }),
    ),
  deleteMembersIdBoardStarsIdStar: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
  getMembersIdBoards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boards',
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
        lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
      }),
    )
    .output(z.array(BoardSchema)),
  getMembersIdBoardsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardsInvited',
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.array(BoardSchema)),
  getMembersIdCards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/cards',
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
          .default('visible')
          .exactOptional(),
      }),
    )
    .output(z.array(CardSchema)),
  getMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds',
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(BoardBackgroundSchema)),
  postMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customBoardBackgrounds',
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
    .output(BoardBackgroundSchema),
  getMembersIdCustomBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds/{idBackground}',
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }))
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
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        idBackground: TrelloIDSchema,
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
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
    .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema })),
  getMembersIdCustomEmoji: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customEmoji',
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomEmojiSchema)),
  postMembersIdCustomEmoji: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customEmoji',
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, file: z.file(), name: z.string().min(2).max(64) }))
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
      z.object({
        id: TrelloIDSchema,
        idEmoji: TrelloIDSchema,
        fields: z.enum(['name', 'url', 'all']).default('all').exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(CustomStickerSchema)),
  postMembersIdCustomStickers: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customStickers',
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, file: z.file() }))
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
      z.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  getMembersIdNotifications: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notifications',
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        entities: z.stringbool().default(false).exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    )
    .output(z.array(NotificationSchema)),
  getMembersIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizations',
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema)),
  getMembersIdOrganizationsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizationsInvited',
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema)),
  getMembersIdSavedSearches: oc
    .route({
      method: 'GET',
      path: '/members/{id}/savedSearches',
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(SavedSearchSchema)),
  postMembersIdSavedSearches: oc
    .route({
      method: 'POST',
      path: '/members/{id}/savedSearches',
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string(),
        query: z.string(),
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
    .input(z.object({ id: z.string(), idSearch: z.string() }))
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
      z.object({
        id: z.string(),
        idSearch: z.string(),
        name: z.string().exactOptional(),
        query: z.string().exactOptional(),
        pos: z.string().exactOptional(),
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
    .input(z.object({ id: z.string(), idSearch: z.string() })),
  getMembersIdTokens: oc
    .route({
      method: 'GET',
      path: '/members/{id}/tokens',
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, webhooks: z.stringbool().default(false).exactOptional() }),
    )
    .output(z.array(TokenSchema)),
  postMembersIdAvatar: oc
    .route({
      method: 'POST',
      path: '/members/{id}/avatar',
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), file: z.file() })),
  postMembersIdOneTimeMessagesDismissed: oc
    .route({
      method: 'POST',
      path: '/members/{id}/oneTimeMessagesDismissed',
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getMembersIdNotificationChannelSettings: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notificationChannelSettings',
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      successDescription: 'Success',
    })
    .input(z.object({ id: z.union([TrelloIDSchema, z.string()]) }))
    .output(z.array(NotificationChannelSettingsSchema)),
  putMembersIdNotificationChannelSettings: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/notificationChannelSettings',
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Blocked key or array of blocked keys.' }),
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
    .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }))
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
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Singular key or array of notification keys' }),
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
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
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
      z.object({
        id: TrelloIDSchema,
        board: z.stringbool().default(false).exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
        card: z.stringbool().default(false).exactOptional(),
        card_fields: CardFieldsSchema.default('name').exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        entities: z.stringbool().default(false).exactOptional(),
        fields: NotificationFieldsSchema.default('all').exactOptional(),
        list: z.stringbool().default(false).exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: MemberFieldsSchema.default(
          'avatarHash,fullName,initials,username',
        ).exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
      }),
    )
    .output(z.xor([NotificationSchema])),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      summary: "Update a Notification's read status",
      description: 'Update the read status of a notification',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, unread: z.stringbool().exactOptional() }))
    .output(z.xor([NotificationSchema])),
  getNotificationsIdField: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/{field}',
      summary: 'Get a field of a Notification',
      description: 'Get a specific property of a notification',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(z.xor([NotificationSchema])),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      summary: 'Mark all Notifications as read',
      description: 'Mark all notifications as read',
      successDescription: 'Success',
    })
    .input(
      z.object({
        read: z.stringbool().default(true).exactOptional(),
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TrelloIDSchema),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.xor([NotificationSchema])),
  putNotificationsIdUnread: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}/unread',
      summary: "Update Notification's read status",
      description: "Update Notification's read status",
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, value: z.string().exactOptional() }))
    .output(z.xor([NotificationSchema])),
  getNotificationsIdBoard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/board',
      summary: 'Get the Board a Notification is on',
      description: 'Get the board a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([BoardSchema])),
  getNotificationsIdCard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/card',
      summary: 'Get the Card a Notification is on',
      description: 'Get the card a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([CardSchema])),
  getNotificationsIdList: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/list',
      summary: 'Get the List a Notification is on',
      description: 'Get the list a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([TrelloListSchema])),
  getNotificationsIdMember: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/member',
      summary: 'Get the Member a Notification is about (not the creator)',
      description: 'Get the member (not the creator) a notification is about',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([MemberSchema])),
  getNotificationsIdMemberCreator: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/memberCreator',
      summary: 'Get the Member who created the Notification',
      description: 'Get the member who created the notification',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(z.xor([MemberSchema])),
  getNotificationsIdOrganization: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/organization',
      summary: "Get a Notification's associated Organization",
      description: 'Get the organization a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.xor([OrganizationSchema])),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      summary: 'Create a new Organization',
      description: 'Create a new Workspace',
      successDescription: 'Success',
    })
    .input(
      z.object({
        displayName: z.string(),
        desc: z.string().exactOptional(),
        name: z.string().min(3).exactOptional(),
        website: z.url().exactOptional(),
      }),
    )
    .output(z.xor([OrganizationSchema])),
  getOrganizationsId: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}',
      summary: 'Get an Organization',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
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
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        website: z.string().exactOptional(),
        'prefs/associatedDomain': z.string().exactOptional(),
        'prefs/externalMembersDisabled': z.stringbool().exactOptional(),
        'prefs/googleAppsVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'prefs/boardVisibilityRestrict/org': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/private': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/public': z.string().exactOptional(),
        'prefs/orgInviteRestrict': z.string().exactOptional(),
        'prefs/permissionLevel': z.string().exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  getOrganizationsIdField: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/{field}',
      summary: 'Get field on Organization',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema),
  getOrganizationsIdActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/actions',
      summary: 'Get Actions for Organization',
      description: 'List the actions on a Workspace',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(ActionSchema)),
  getOrganizationsIdBoards: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/boards',
      summary: 'Get Boards in an Organization',
      description: 'List the boards in a Workspace',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'open', 'closed', 'members', 'organization', 'public'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
      }),
    )
    .output(z.array(z.xor([BoardSchema]))),
  getOrganizationsIdExports: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/exports',
      summary: "Retrieve Organization's Exports",
      description: 'Retrieve the exports that exist for the given organization',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(ExportSchema)),
  postOrganizationsIdExports: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/exports',
      summary: 'Create Export for Organizations',
      description: 'Kick off CSV export for an organization',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: TrelloIDSchema, attachments: z.stringbool().default(true).exactOptional() }),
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
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(z.xor([MemberSchema]))),
  putOrganizationsIdMembers: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members',
      summary: "Update an Organization's Members",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        email: z.email(),
        fullName: z.string().min(1),
        type: z.enum(['admin', 'normal']).default('normal').exactOptional(),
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
      z.object({
        id: TrelloIDSchema,
        filter: z
          .enum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'])
          .default('all')
          .exactOptional(),
        member: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([MembershipsSchema]))),
  getOrganizationsIdMembershipsIdMembership: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/memberships/{idMembership}',
      summary: 'Get a Membership of an Organization',
      description: 'Get a single Membership for an Organization',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        member: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.xor([MembershipsSchema])),
  getOrganizationsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/pluginData',
      summary: 'Get the pluginData Scoped to Organization',
      description: 'Get organization scoped pluginData on this Workspace',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(z.array(z.xor([PluginDataSchema]))),
  getOrganizationsIdTags: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/tags',
      summary: 'Get Tags of an Organization',
      description: "List the organization's collections",
      successDescription: 'Success',
    })
    .input(z.object({ id: z.union([z.string(), TrelloIDSchema]) }))
    .output(z.array(z.xor([TagSchema]))),
  postOrganizationsIdTags: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/tags',
      summary: 'Create a Tag in Organization',
      description: 'Create a Tag in an Organization',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.union([z.string(), TrelloIDSchema]) }))
    .output(z.xor([TagSchema])),
  putOrganizationsIdMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Update a Member of an Organization',
      description: 'Add a member to a Workspace or update their member type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        idMember: z.union([z.string(), TrelloIDSchema]),
        type: z.enum(['admin', 'normal']),
      }),
    )
    .output(z.xor([MemberSchema])),
  deleteOrganizationsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Remove a Member from an Organization',
      description: 'Remove a member from a Workspace',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.union([TrelloIDSchema, z.string().meta({ description: 'Name of the organization' })]),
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
      z.object({
        id: TrelloIDSchema,
        idMember: z.union([TrelloIDSchema, z.string()]),
        value: z.stringbool(),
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
    .input(z.object({ id: TrelloIDSchema, file: z.file().exactOptional() }))
    .output(z.xor([OrganizationSchema])),
  deleteOrganizationsIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/logo',
      summary: 'Delete Logo for Organization',
      description: 'Delete a the logo from a Workspace',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdMembersIdMemberAll: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}/all',
      summary: 'Remove a Member from an Organization and all Organization Boards',
      description: 'Remove a member from a Workspace and from all Workspace boards',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteOrganizationsIdPrefsAssociatedDomain: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/associatedDomain',
      summary: 'Remove the associated Google Apps domain from a Workspace',
      description: 'Remove the associated Google Apps domain from a Workspace',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdPrefsOrgInviteRestrict: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/orgInviteRestrict',
      summary: 'Delete the email domain restriction on who can be invited to the Workspace',
      description: 'Remove the email domain restriction on who can be invited to the Workspace',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdTagsIdTag: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/tags/{idTag}',
      summary: "Delete an Organization's Tag",
      description: "Delete an organization's tag",
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), idTag: z.string() })),
  getOrganizationsIdNewBillableGuestsIdBoard: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/newBillableGuests/{idBoard}',
      summary: 'Get Organizations new billable guests',
      description: 'Used to check whether the given board has new billable guests on it.',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}/',
      summary: 'Get a Plugin',
      description: 'Get plugins',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
    .output(PluginSchema),
  putPluginsId: oc
    .route({
      method: 'PUT',
      path: '/plugins/{id}/',
      summary: 'Update a Plugin',
      description: 'Update a Plugin',
      successDescription: 'Success',
    })
    .input(z.object({ id: TrelloIDSchema }))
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
      z.object({
        idPlugin: TrelloIDSchema,
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  putPluginsIdPluginListingsIdListing: oc
    .route({
      method: 'PUT',
      path: '/plugins/{idPlugin}/listings/{idListing}',
      summary: "Updating Plugin's Listing",
      description: 'Update an existing listing for your Power-Up',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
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
      z.object({
        query: z.string().min(1).max(16834),
        idBoards: z.union([z.literal('mine'), TrelloIDSchema]).exactOptional(),
        idOrganizations: z.string().exactOptional(),
        idCards: z.string().exactOptional(),
        modelTypes: z.string().default('all').exactOptional(),
        board_fields: z.string().default('name,idOrganization').exactOptional(),
        boards_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(10)
          .exactOptional(),
        board_organization: z.stringbool().default(false).exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        cards_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(10)
          .exactOptional(),
        cards_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(100),
          )
          .default(0)
          .exactOptional(),
        card_board: z.stringbool().default(false).exactOptional(),
        card_list: z.stringbool().default(false).exactOptional(),
        card_members: z.stringbool().default(false).exactOptional(),
        card_stickers: z.stringbool().default(false).exactOptional(),
        card_attachments: z.string().default('false').exactOptional(),
        organization_fields: z.string().default('name,displayName').exactOptional(),
        organizations_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash,fullName,initials,username,confirmed')
          .exactOptional(),
        members_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        partial: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([MemberSchema, CardSchema, BoardSchema, OrganizationSchema]))),
  getSearchMembers: oc
    .route({
      method: 'GET',
      path: '/search/members/',
      summary: 'Search for Members',
      description: 'Search for Trello members.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        query: z.string().min(1).max(16394),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(20),
          )
          .default(8)
          .exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        idOrganization: TrelloIDSchema.exactOptional(),
        onlyOrgMembers: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(MemberSchema)),
  getTokensToken: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}',
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        token: z.string(),
        fields: TokenFieldsSchema.default('all').exactOptional(),
        webhooks: z.stringbool().default(false).exactOptional(),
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
    .input(
      z.object({ token: z.string(), fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(MemberSchema),
  getTokensTokenWebhooks: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks',
      summary: 'Get Webhooks for Token',
      description: 'Retrieve all webhooks created with a Token.',
      successDescription: 'Success',
    })
    .input(z.object({ token: z.string() }))
    .output(z.array(WebhookSchema)),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        token: z.string(),
        description: z.string().exactOptional(),
        callbackURL: z.url(),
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
    .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema }))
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
      z.object({
        token: z.string(),
        idWebhook: TrelloIDSchema,
        description: z.string().exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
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
    .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
  deleteTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/',
      summary: 'Delete a Token',
      description: 'Delete a token.',
      successDescription: 'Success',
    })
    .input(z.object({ token: z.string() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks/',
      summary: 'Create a Webhook',
      description: 'Create a new webhook.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
        active: z.stringbool().exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema }))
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
      z.object({
        id: TrelloIDSchema,
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
        active: z.stringbool().exactOptional(),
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
    .input(z.object({ id: TrelloIDSchema })),
  getWebhooksIdField: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}/{field}',
      summary: 'Get a field on a Webhook',
      description: 'Get a field on a Webhook',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum([
          'active',
          'callbackURL',
          'description',
          'idModel',
          'consecutiveFailures',
          'firstConsecutiveFailDate',
        ]),
      }),
    ),
}
