import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        id: TrelloIDSchema,
        display: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        entities: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.optional(v.string(), 'all')),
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
        member_fields: v.optional(v.optional(v.string(), 'avatarHash,fullName,initials,username')),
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
          v.optional(v.string(), 'avatarHash,fullName,initials,username'),
        ),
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
    .input(v.object({ id: TrelloIDSchema, text: v.string() })),
  deleteActionsId: oc
    .route({
      method: 'DELETE',
      path: '/actions/{id}',
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  getActionsIdField: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/{field}',
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema),
  getActionsIdBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{id}/board',
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(BoardFieldsSchema) }))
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
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(CardFieldsSchema, 'all')) }),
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
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(ListFieldsSchema, 'all')) }),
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
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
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
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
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
    .input(v.object({ id: TrelloIDSchema, value: v.string() })),
  getActionsIdActionReactions: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactions',
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idAction: TrelloIDSchema,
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
        emoji: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        idAction: TrelloIDSchema,
        shortName: v.optional(
          v.pipe(
            v.string(),
            v.description('The primary `shortName` of the emoji to add. See [/emoji](#emoji)'),
          ),
        ),
        skinVariation: v.optional(
          v.pipe(
            v.string(),
            v.description('The `skinVariation` of the emoji to add. See [/emoji](#emoji)'),
          ),
        ),
        native: v.optional(
          v.pipe(
            v.string(),
            v.description('The emoji to add as a native unicode emoji. See [/emoji](#emoji)'),
          ),
        ),
        unified: v.optional(
          v.pipe(
            v.string(),
            v.description('The `unified` value of the emoji to add. See [/emoji](#emoji)'),
          ),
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
      v.object({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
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
        emoji: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
    .input(v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
  getActionsIdActionReactionsSummary: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/reactionsSummary',
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      successDescription: 'Success',
    })
    .input(v.object({ idAction: TrelloIDSchema })),
  getApplicationsKeyCompliance: oc
    .route({
      method: 'GET',
      path: '/applications/{key}/compliance',
      summary: "Get Application's compliance data",
      successDescription: 'Success',
    })
    .input(v.object({ key: v.string() })),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      summary: 'Batch Requests',
      description: 'Make up to 10 GET requests in a single, batched API call.',
      successDescription: 'Success',
    })
    .input(v.object({ urls: v.string() })),
  getBoardsIdMemberships: oc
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
    ),
  deleteBoardsId: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}',
      summary: 'Delete a Board',
      description: 'Delete a board.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() })),
  getBoardsIdField: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/{field}',
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), field: v.string() })),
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
    ),
  getBoardsBoardIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/boards/{boardId}/boardStars',
      summary: 'Get boardStars on a Board',
      successDescription: 'Success',
    })
    .input(v.object({ boardId: v.string(), filter: v.optional(v.optional(v.string(), 'mine')) }))
    .output(v.array(v.union([BoardStarsSchema]))),
  getBoardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/checklists',
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() })),
  getBoardsIdCards: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/cards',
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        filter: v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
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
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomFieldSchema)),
  getBoardsIdLabels: oc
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
    ),
  postBoardsIdLabels: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/labels',
      summary: 'Create a Label on a Board',
      description: 'Create a new Label on a Board.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), name: v.string(), color: v.string() })),
  getBoardsIdLists: oc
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
    .output(v.array(TrelloListSchema)),
  postBoardsIdLists: oc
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
    .output(TrelloListSchema),
  getBoardsIdListsFilter: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/lists/{filter}',
      summary: 'Get filtered Lists on a Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, filter: ViewFilterSchema })),
  getBoardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/members',
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  putBoardsIdMembers: oc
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
    ),
  deleteBoardsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/members/{idMember}',
      summary: 'Remove Member from Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putBoardsIdMembershipsIdMembership: oc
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
    ),
  putBoardsIdMyPrefsEmailPosition: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/emailPosition',
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: v.picklist(['bottom', 'top']) })),
  putBoardsIdMyPrefsIdEmailList: oc
    .route({
      method: 'PUT',
      path: '/boards/{id}/myPrefs/idEmailList',
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putBoardsIdMyPrefsShowSidebar: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarActivity: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarBoardActions: oc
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
    ),
  putBoardsIdMyPrefsShowSidebarMembers: oc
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
    ),
  postBoardsIdCalendarKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/calendarKey/generate',
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  postBoardsIdEmailKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/emailKey/generate',
      summary: 'Create a emailKey for a Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  postBoardsIdIdTags: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/idTags',
      summary: 'Create a Tag for a Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  postBoardsIdMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/markAsViewed',
      summary: 'Mark Board as viewed',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  getBoardsIdBoardPlugins: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/boardPlugins',
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(PluginSchema)),
  postBoardsIdBoardPlugins: oc
    .route({
      method: 'POST',
      path: '/boards/{id}/boardPlugins',
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idPlugin: v.optional(TrelloIDSchema) })),
  deleteBoardsIdBoardPluginsIdPlugin: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/boardPlugins/{idPlugin}',
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
  getBoardsIdPlugins: oc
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
    .output(ExportSchema),
  getBoardsIdExportsIdExport: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema),
  deleteBoardsIdExportsIdExport: oc
    .route({
      method: 'DELETE',
      path: '/boards/{id}/exports/{idExport}',
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsIdExportDownload: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/{idExport}/download',
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
    })
    .input(v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  getBoardsIdExportsMostRecent: oc
    .route({
      method: 'GET',
      path: '/boards/{id}/exports/mostRecent',
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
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
      v.object({
        name: v.optional(v.string()),
        desc: v.optional(v.string()),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
            ),
          ]),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        dueComplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        idList: TrelloIDSchema,
        idMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.union([TrelloIDSchema])),
          ),
        ),
        idLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.union([TrelloIDSchema])),
          ),
        ),
        urlSource: v.optional(v.pipe(v.string(), v.url())),
        fileSource: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        idCardSource: v.optional(TrelloIDSchema),
        keepFromSource: v.optional(
          v.optional(
            v.picklist([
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
            ]),
            'all',
          ),
        ),
        address: v.optional(v.string()),
        locationName: v.optional(v.string()),
        coordinates: v.optional(v.string()),
        cardRole: v.optional(v.nullable(v.picklist(['separator', 'board', 'mirror', 'link']))),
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.string()),
        actions: v.optional(v.string()),
        attachments: v.optional(
          v.optional(
            v.union([
              v.literal('cover'),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ]),
            'false',
          ),
        ),
        attachment_fields: v.optional(v.optional(v.string(), 'all')),
        members: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        member_fields: v.optional(v.string()),
        membersVoted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        memberVoted_fields: v.optional(v.string()),
        checkItemStates: v.optional(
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
        checklist_fields: v.optional(v.optional(v.string(), 'all')),
        board: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        board_fields: v.optional(v.string()),
        list: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
        stickers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sticker_fields: v.optional(v.optional(v.string(), 'all')),
        customFieldItems: v.optional(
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
        idMembers: v.optional(TrelloIDSchema),
        idAttachmentCover: v.optional(TrelloIDSchema),
        idList: v.optional(TrelloIDSchema),
        idLabels: v.optional(TrelloIDSchema),
        idBoard: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ]),
        ),
        due: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        start: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        dueComplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        subscribed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        address: v.optional(v.string()),
        locationName: v.optional(v.string()),
        coordinates: v.optional(v.string()),
        cover: v.optional(
          v.partial(
            v.object({
              value: v.pipe(
                v.partial(
                  v.object({
                    color: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description(
                        'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                      ),
                      v.metadata({ examples: ['pink'] }),
                    ),
                    brightness: v.pipe(
                      v.picklist(['dark', 'light']),
                      v.description(
                        'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                      ),
                    ),
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
                ),
              ),
            }),
          ),
        ),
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
    .input(v.object({ id: TrelloIDSchema })),
  getCardsIdField: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/{field}',
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: CardFieldsSchema }))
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
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.optional(v.string(), 'commentCard, updateCard:idList')),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', maximum: 19 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.maxValue(19),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(ActionSchema)),
  getCardsIdAttachments: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments',
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'all')),
        filter: v.optional(v.optional(v.string(), 'false')),
      }),
    )
    .output(v.array(v.union([AttachmentSchema]))),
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
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        file: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        url: v.optional(v.string()),
        setCover: v.optional(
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
    .output(v.array(v.union([AttachmentSchema]))),
  getCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.union([AttachmentFieldsSchema])),
              ),
              ['all'],
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.union([AttachmentSchema]))),
  deleteCardsIdAttachmentsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/attachments/{idAttachment}',
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
  getCardsIdBoard: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/board',
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) })),
  getCardsIdCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checkItemStates',
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) })),
  getCardsIdChecklists: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/checklists',
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        checkItems: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
        checkItem_fields: v.optional(
          v.picklist([
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        filter: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
        fields: v.optional(
          v.optional(v.picklist(['all', 'name', 'nameData', 'pos', 'state', 'type']), 'all'),
        ),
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
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        idChecklistSource: v.optional(TrelloIDSchema),
        pos: v.optional(v.string()),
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
      v.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: v.optional(
          v.optional(v.string(), 'name,nameData,pos,state,due,dueReminder,idMember'),
        ),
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
      v.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        name: v.optional(v.string()),
        state: v.optional(v.picklist(['complete', 'incomplete'])),
        idChecklist: v.optional(TrelloIDSchema),
        pos: v.optional(PosStringOrNumberSchema),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueReminder: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
        ),
        idMember: v.optional(TrelloIDSchema),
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
    .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  getCardsIdList: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/list',
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) })),
  getCardsIdMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/members',
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'avatarHash,fullName,initials,username')),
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'avatarHash,fullName,initials,username')),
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
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getCardsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/pluginData',
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  getCardsIdStickers: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/stickers',
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) })),
  postCardsIdStickers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/stickers',
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        image: v.string(),
        top: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        rotate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.minValue(0),
                v.maxValue(360),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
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
    .input(
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'all')),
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
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        rotate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.minValue(0),
                v.maxValue(360),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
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
    .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  putCardsIdActionsIdActionComments: oc
    .route({
      method: 'PUT',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: v.string() })),
  deleteCardsIdActionsIdActionComments: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/actions/{idAction}/comments',
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
  putCardsIdCardCustomFieldIdCustomFieldItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/customField/{idCustomField}/item',
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      successDescription: 'Success',
    })
    .input(v.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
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
      v.partial(
        v.object({
          customFieldItems: v.pipe(
            v.array(
              v.partial(
                v.object({
                  idCustomField: v.pipe(
                    v.any(),
                    v.description('The ID of the Custom Field'),
                    v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                  ),
                  value: v.pipe(
                    v.partial(
                      v.object({
                        text: v.string(),
                        checked: v.boolean(),
                        date: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
                        ),
                        number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
                      }),
                    ),
                    v.description(
                      "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                    ),
                  ),
                  idValue: v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                    ),
                    v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'An array of objects containing the custom field ID, key and value, and ID of list type option.',
            ),
          ),
        }),
      ),
    ),
  getCardsIdCustomFieldItems: oc
    .route({
      method: 'GET',
      path: '/cards/{id}/customFieldItems',
      summary: 'Get Custom Field Items for a Card',
      description: 'Get the custom field items for a card.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomFieldItemsSchema)),
  postCardsIdActionsComments: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/actions/comments',
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, text: v.string() }))
    .output(ActionSchema),
  postCardsIdIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idLabels',
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) })),
  postCardsIdIdMembers: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/idMembers',
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) })),
  postCardsIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/labels',
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, color: v.string(), name: v.optional(v.string()) })),
  postCardsIdMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{id}/markAssociatedNotificationsRead',
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  deleteCardsIdIdLabelsIdLabel: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idLabels/{idLabel}',
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
  deleteCardsIdIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/idMembers/{idMember}',
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteCardsIdMembersVotedIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{id}/membersVoted/{idMember}',
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
        pos: v.optional(PosStringOrNumberSchema),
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
    .input(v.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      summary: 'Create a Checklist',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: TrelloIDSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        pos: v.optional(PosStringOrNumberSchema),
        idChecklistSource: v.optional(TrelloIDSchema),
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
      v.object({
        id: TrelloIDSchema,
        cards: v.optional(
          v.optional(v.picklist(['all', 'closed', 'none', 'open', 'visible']), 'none'),
        ),
        checkItems: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
        checkItem_fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        fields: v.optional(v.optional(v.string(), 'all')),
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
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        pos: v.optional(PosStringOrNumberSchema),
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
    .input(v.object({ id: TrelloIDSchema })),
  getChecklistsIdField: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/{field}',
      summary: 'Get field on a Checklist',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) })),
  putChecklistsIdField: oc
    .route({
      method: 'PUT',
      path: '/checklists/{id}/{field}',
      summary: 'Update field on a Checklist',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist(['name', 'pos']),
        value: v.union([PosStringOrNumberSchema, TrelloIDSchema]),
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.picklist(['all', 'name']), 'all')),
      }),
    ),
  getChecklistsIdCards: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/cards',
      summary: 'Get the Card a Checklist is on',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  getChecklistsIdCheckItems: oc
    .route({
      method: 'GET',
      path: '/checklists/{id}/checkItems',
      summary: 'Get Checkitems on a Checklist',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
        fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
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
      v.object({
        id: TrelloIDSchema,
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        pos: v.optional(v.optional(PosStringOrNumberSchema, 'bottom')),
        checked: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueReminder: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
        ),
        idMember: v.optional(TrelloIDSchema),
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
      v.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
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
    .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
  postCustomFields: oc
    .route({
      method: 'POST',
      path: '/customFields',
      summary: 'Create a new Custom Field on a Board',
      description: 'Create a new Custom Field on a board.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idModel: v.pipe(
          TrelloIDSchema,
          v.description(
            'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          ),
        ),
        modelType: v.pipe(
          v.literal('board'),
          v.description(
            'The type of model that the Custom Field is being defined on. This should always be `board`.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the Custom Field')),
        type: v.pipe(
          v.picklist(['checkbox', 'list', 'number', 'text', 'date']),
          v.description('The type of Custom Field to create.'),
        ),
        options: v.optional(v.pipe(v.string(), v.description('If the type is `checkbox` '))),
        pos: v.pipe(PosStringOrNumberSchema, v.description('')),
        display_cardFront: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether this Custom Field should be shown on the front of Cards'),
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
    .input(v.object({ id: TrelloIDSchema }))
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
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.pipe(v.string(), v.description('The name of the Custom Field'))),
        pos: v.optional(PosStringOrNumberSchema),
        'display/cardFront': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to display this custom field on the front of cards'),
          ),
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
    .input(v.object({ id: TrelloIDSchema })),
  getCustomFieldsIdOptions: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options',
      summary: 'Get Options of Custom Field drop down',
      description: 'Get the options of a drop down Custom Field',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  postCustomFieldsIdOptions: oc
    .route({
      method: 'POST',
      path: '/customFields/{id}/options',
      summary: 'Add Option to Custom Field dropdown',
      description: 'Add an option to a dropdown Custom Field',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  getCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'GET',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Get Option of Custom Field dropdown',
      description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: oc
    .route({
      method: 'DELETE',
      path: '/customFields/{id}/options/{idCustomFieldOption}',
      summary: 'Delete Option of Custom Field dropdown',
      description: 'Delete an option from a Custom Field dropdown.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
  getEmoji: oc
    .route({
      method: 'GET',
      path: '/emoji',
      summary: 'List available Emoji',
      description: 'List available Emoji',
      successDescription: 'Success',
    })
    .input(
      v.object({
        locale: v.optional(v.string()),
        spritesheets: v.optional(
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
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'all')),
        members: v.optional(v.optional(v.string(), 'none')),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        ),
        member_filter: v.optional(v.optional(v.string(), 'none')),
        member_sort: v.optional(v.string()),
        member_sortBy: v.optional(v.optional(v.string(), 'none')),
        member_sortOrder: v.optional(v.optional(v.string(), 'id')),
        member_startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        member_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        organizations: v.optional(v.optional(v.string(), 'none')),
        organization_fields: v.optional(v.optional(v.string(), 'none')),
        organization_paid_accounts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        organization_memberships: v.optional(v.optional(v.string(), 'none')),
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
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(EnterpriseAuditLogSchema)),
  getEnterprisesIdAdmins: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/admins',
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'fullName, userName')),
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
      v.object({
        id: TrelloIDSchema,
        authenticate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        confirmationAccepted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        returnUrl: v.optional(v.optional(v.nullable(v.pipe(v.string(), v.url())), null)),
        tosAccepted: v.optional(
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
    .output(v.partial(v.object({ signupUrl: v.string() }))),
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
      v.object({
        id: TrelloIDSchema,
        licensed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        deactivated: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        collaborator: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        admin: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        activeSince: v.optional(v.optional(v.string(), 'none')),
        inactiveSince: v.optional(v.optional(v.string(), 'none')),
        search: v.optional(v.optional(v.string(), 'none')),
        cursor: v.optional(v.optional(v.string(), 'none')),
      }),
    )
    .output(v.array(MembershipSchema)),
  getEnterprisesIdMembers: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members',
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials, username')),
        filter: v.optional(v.nullable(v.string())),
        sort: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(
          v.optional(v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])), null),
        ),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(v.optional(v.string(), 'none')),
        organization_fields: v.optional(v.optional(v.string(), 'displayName')),
        board_fields: v.optional(v.optional(v.string(), 'name')),
      }),
    )
    .output(v.array(MemberSchema)),
  getEnterprisesIdMembersIdMember: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/members/{idMember}',
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials, username')),
        organization_fields: v.optional(v.optional(v.string(), 'displayName')),
        board_fields: v.optional(v.optional(v.string(), 'name')),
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
    .input(v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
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
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.union([OrganizationSchema])),
        ),
      }),
    )
    .output(v.array(v.union([TransferrableOrganizationSchema]))),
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
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.union([OrganizationSchema])),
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
      v.object({
        id: TrelloIDSchema,
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        activeSince: v.optional(v.string()),
        inactiveSince: v.optional(v.string()),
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
      v.object({
        id: TrelloIDSchema,
        activeSince: v.optional(v.string()),
        inactiveSince: v.optional(v.string()),
      }),
    )
    .output(v.array(PendingOrganizationsSchema)),
  postEnterprisesIdTokens: oc
    .route({
      method: 'POST',
      path: '/enterprises/{id}/tokens',
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), expiration: v.optional(v.optional(v.string(), 'none')) })),
  getEnterprisesIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/enterprises/{id}/organizations',
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
        filter: v.optional(v.optional(v.string(), 'all')),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(v.array(OrganizationSchema)),
  putEnterprisesIdOrganizations: oc
    .route({
      method: 'PUT',
      path: '/enterprises/{id}/organizations',
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idOrganization: v.string() }))
    .output(v.array(v.union([OrganizationSchema]))),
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
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        fields: v.optional(
          v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
        ),
        organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'displayName')),
        board_fields: v.optional(v.optional(BoardFieldsSchema, 'name')),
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
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdAdminsIdMember: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/admins/{idMember}',
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteEnterprisesIdOrganizationsIdOrg: oc
    .route({
      method: 'DELETE',
      path: '/enterprises/{id}/organizations/{idOrg}',
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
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
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.union([OrganizationSchema])),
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
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) })),
  putLabelsId: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}',
      summary: 'Update a Label',
      description: 'Update a label by ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        color: v.optional(ColorSchema),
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
    .input(v.object({ id: TrelloIDSchema })),
  putLabelsIdField: oc
    .route({
      method: 'PUT',
      path: '/labels/{id}/{field}',
      summary: 'Update a field on a label',
      description: 'Update a field on a label.',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: v.string(), field: v.picklist(['color', 'name']), value: TrelloIDSchema }),
    ),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      summary: 'Create a Label',
      description: 'Create a new Label on a Board.',
      successDescription: 'Success',
    })
    .input(v.object({ name: v.string(), color: ColorSchema, idBoard: v.string() })),
  getListsId: oc
    .route({
      method: 'GET',
      path: '/lists/{id}',
      summary: 'Get a List',
      description: 'Get information about a List',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(v.optional(v.string(), 'name,closed,idBoard,pos')),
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
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        closed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        idBoard: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.picklist(['top', 'bottom']),
          ]),
        ),
        subscribed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        name: v.string(),
        idBoard: TrelloIDSchema,
        idListSource: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.picklist(['top', 'bottom']),
          ]),
        ),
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
    .input(v.object({ id: TrelloIDSchema })),
  postListsIdMoveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{id}/moveAllCards',
      summary: 'Move all Cards in List',
      description: 'Move all Cards in a List',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
  putListsIdClosed: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/closed',
      summary: 'Archive or unarchive a list',
      description: 'Archive or unarchive a list',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: v.optional(TrelloIDSchema) })),
  putListsIdIdBoard: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/idBoard',
      summary: 'Move List to Board',
      description: 'Move a List to a different Board',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  putListsIdField: oc
    .route({
      method: 'PUT',
      path: '/lists/{id}/{field}',
      summary: 'Update a field on a List',
      description: 'Rename a list',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist(['name', 'pos', 'subscribed']),
        value: v.optional(
          v.union([
            v.pipe(v.string(), v.description('The new name for the List')),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The new position for the List'),
            ),
            v.pipe(v.picklist(['top', 'bottom']), v.description('The new position for the List')),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
        ),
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
    .input(v.object({ id: v.string(), filter: v.optional(v.string()) })),
  getListsIdBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/board',
      summary: 'Get the Board a List is on',
      description: 'Get the board a list is on',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.optional(v.string(), 'all')) })),
  getListsIdCards: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/cards',
      summary: 'Get Cards in a List',
      description: 'List the cards in a list',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CardSchema)),
  getMembersId: oc
    .route({
      method: 'GET',
      path: '/members/{id}',
      summary: 'Get a Member',
      description: 'Get a member',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        actions: v.optional(v.string()),
        boards: v.optional(v.string()),
        boardBackgrounds: v.optional(
          v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'none'),
        ),
        boardsInvited: v.optional(
          v.picklist([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ]),
        ),
        boardsInvited_fields: v.optional(
          v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
        ),
        boardStars: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cards: v.optional(v.optional(v.string(), 'none')),
        customBoardBackgrounds: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
        customEmoji: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
        customStickers: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
        fields: v.optional(v.optional(MemberFieldsSchema, 'all')),
        notifications: v.optional(v.string()),
        organizations: v.optional(
          v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        ),
        organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
        organization_paid_account: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        organizationsInvited: v.optional(
          v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        ),
        organizationsInvited_fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
        paid_account: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        savedSearches: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tokens: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
      }),
    )
    .output(v.union([MemberSchema])),
  putMembersId: oc
    .route({
      method: 'PUT',
      path: '/members/{id}',
      summary: 'Update a Member',
      description: 'Update a Member',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fullName: v.optional(v.string()),
        initials: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4))),
        username: v.optional(v.string()),
        bio: v.optional(v.string()),
        avatarSource: v.optional(v.picklist(['gravatar', 'none', 'upload'])),
        'prefs/colorBlind': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'prefs/locale': v.optional(v.string()),
        'prefs/minutesBetweenSummaries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.union([MemberSchema])),
  getMembersIdField: oc
    .route({
      method: 'GET',
      path: '/members/{id}/{field}',
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(v.union([MemberSchema])),
  getMembersIdActions: oc
    .route({
      method: 'GET',
      path: '/members/{id}/actions',
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, filter: v.optional(v.string()) }))
    .output(v.array(v.union([MemberSchema]))),
  getMembersIdBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds',
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
        ),
      }),
    )
    .output(v.array(v.union([BoardBackgroundSchema]))),
  postMembersIdBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardBackgrounds',
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
    .output(v.array(v.union([BoardBackgroundSchema]))),
  getMembersIdBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardBackgrounds/{idBackground}',
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        fields: v.optional(
          v.optional(v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']), 'all'),
        ),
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
      v.object({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
        tile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
  getMembersIdBoardStars: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars',
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  postMembersIdBoardStars: oc
    .route({
      method: 'POST',
      path: '/members/{id}/boardStars',
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(v.array(BoardStarsSchema)),
  getMembersIdBoardStarsIdStar: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardStars/{idStar}',
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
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
      v.object({
        id: TrelloIDSchema,
        idStar: TrelloIDSchema,
        pos: v.optional(PosStringOrNumberSchema),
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
    .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
  getMembersIdBoards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boards',
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.optional(
            v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
            'all',
          ),
        ),
        fields: v.optional(v.optional(BoardFieldsSchema, 'all')),
        lists: v.optional(v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none')),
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
        organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'name,displayName')),
      }),
    )
    .output(v.array(BoardSchema)),
  getMembersIdBoardsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/boardsInvited',
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(BoardFieldsSchema, 'all')) }),
    )
    .output(v.array(BoardSchema)),
  getMembersIdCards: oc
    .route({
      method: 'GET',
      path: '/members/{id}/cards',
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.optional(
            v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
            'visible',
          ),
        ),
      }),
    )
    .output(v.array(CardSchema)),
  getMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds',
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(BoardBackgroundSchema)),
  postMembersIdCustomBoardBackgrounds: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customBoardBackgrounds',
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
    .output(BoardBackgroundSchema),
  getMembersIdCustomBoardBackgroundsIdBackground: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customBoardBackgrounds/{idBackground}',
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }))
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
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        idBackground: TrelloIDSchema,
        brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
        tile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema })),
  getMembersIdCustomEmoji: oc
    .route({
      method: 'GET',
      path: '/members/{id}/customEmoji',
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomEmojiSchema)),
  postMembersIdCustomEmoji: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customEmoji',
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        file: v.file(),
        name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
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
      v.object({
        id: TrelloIDSchema,
        idEmoji: TrelloIDSchema,
        fields: v.optional(v.optional(v.picklist(['name', 'url', 'all']), 'all')),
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
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(CustomStickerSchema)),
  postMembersIdCustomStickers: oc
    .route({
      method: 'POST',
      path: '/members/{id}/customStickers',
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, file: v.file() }))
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
      v.object({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        fields: v.optional(v.optional(v.picklist(['scaled', 'url', 'all']), 'all')),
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
    .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
  getMembersIdNotifications: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notifications',
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        entities: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        display: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filter: v.optional(v.optional(v.string(), 'all')),
        read_filter: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(v.optional(v.string(), 'all')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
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
          v.optional(v.string(), 'avatarHash,fullName,initials,username'),
        ),
      }),
    )
    .output(v.array(NotificationSchema)),
  getMembersIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizations',
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all')),
        fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
        paid_account: v.optional(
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
    .output(v.array(OrganizationSchema)),
  getMembersIdOrganizationsInvited: oc
    .route({
      method: 'GET',
      path: '/members/{id}/organizationsInvited',
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      }),
    )
    .output(v.array(OrganizationSchema)),
  getMembersIdSavedSearches: oc
    .route({
      method: 'GET',
      path: '/members/{id}/savedSearches',
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(SavedSearchSchema)),
  postMembersIdSavedSearches: oc
    .route({
      method: 'POST',
      path: '/members/{id}/savedSearches',
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.string(),
        query: v.string(),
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
    .input(v.object({ id: v.string(), idSearch: v.string() }))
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
      v.object({
        id: v.string(),
        idSearch: v.string(),
        name: v.optional(v.string()),
        query: v.optional(v.string()),
        pos: v.optional(v.string()),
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
    .input(v.object({ id: v.string(), idSearch: v.string() })),
  getMembersIdTokens: oc
    .route({
      method: 'GET',
      path: '/members/{id}/tokens',
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        webhooks: v.optional(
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
    .output(v.array(TokenSchema)),
  postMembersIdAvatar: oc
    .route({
      method: 'POST',
      path: '/members/{id}/avatar',
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), file: v.file() })),
  postMembersIdOneTimeMessagesDismissed: oc
    .route({
      method: 'POST',
      path: '/members/{id}/oneTimeMessagesDismissed',
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema })),
  getMembersIdNotificationChannelSettings: oc
    .route({
      method: 'GET',
      path: '/members/{id}/notificationChannelSettings',
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      successDescription: 'Success',
    })
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]) }))
    .output(v.array(NotificationChannelSettingsSchema)),
  putMembersIdNotificationChannelSettings: oc
    .route({
      method: 'PUT',
      path: '/members/{id}/notificationChannelSettings',
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Blocked key or array of blocked keys.'),
        ),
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
    .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }))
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
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Singular key or array of notification keys'),
        ),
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
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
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
      v.object({
        id: TrelloIDSchema,
        board: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        board_fields: v.optional(v.optional(BoardFieldsSchema, 'name')),
        card: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_fields: v.optional(v.optional(CardFieldsSchema, 'name')),
        display: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        entities: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.optional(NotificationFieldsSchema, 'all')),
        list: v.optional(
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
            'true',
          ),
        ),
        member_fields: v.optional(
          v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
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
          v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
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
        organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'displayName')),
      }),
    )
    .output(v.union([NotificationSchema])),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      summary: "Update a Notification's read status",
      description: 'Update the read status of a notification',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        unread: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.union([NotificationSchema])),
  getNotificationsIdField: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/{field}',
      summary: 'Get a field of a Notification',
      description: 'Get a specific property of a notification',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(v.union([NotificationSchema])),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      summary: 'Mark all Notifications as read',
      description: 'Mark all notifications as read',
      successDescription: 'Success',
    })
    .input(
      v.object({
        read: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrelloIDSchema),
          ),
        ),
      }),
    )
    .output(v.union([NotificationSchema])),
  putNotificationsIdUnread: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}/unread',
      summary: "Update Notification's read status",
      description: "Update Notification's read status",
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, value: v.optional(v.string()) }))
    .output(v.union([NotificationSchema])),
  getNotificationsIdBoard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/board',
      summary: 'Get the Board a Notification is on',
      description: 'Get the board a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(BoardFieldsSchema, 'all')) }),
    )
    .output(v.union([BoardSchema])),
  getNotificationsIdCard: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/card',
      summary: 'Get the Card a Notification is on',
      description: 'Get the card a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(CardFieldsSchema, 'all')) }),
    )
    .output(v.union([CardSchema])),
  getNotificationsIdList: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/list',
      summary: 'Get the List a Notification is on',
      description: 'Get the list a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(ListFieldsSchema, 'all')) }),
    )
    .output(v.union([TrelloListSchema])),
  getNotificationsIdMember: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/member',
      summary: 'Get the Member a Notification is about (not the creator)',
      description: 'Get the member (not the creator) a notification is about',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
    )
    .output(v.union([MemberSchema])),
  getNotificationsIdMemberCreator: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/memberCreator',
      summary: 'Get the Member who created the Notification',
      description: 'Get the member who created the notification',
      successDescription: 'Success',
    })
    .input(
      v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
    )
    .output(v.union([MemberSchema])),
  getNotificationsIdOrganization: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}/organization',
      summary: "Get a Notification's associated Organization",
      description: 'Get the organization a notification is associated with',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      }),
    )
    .output(v.union([OrganizationSchema])),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      summary: 'Create a new Organization',
      description: 'Create a new Workspace',
      successDescription: 'Success',
    })
    .input(
      v.object({
        displayName: v.string(),
        desc: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
        website: v.optional(v.pipe(v.string(), v.url())),
      }),
    )
    .output(v.union([OrganizationSchema])),
  getOrganizationsId: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}',
      summary: 'Get an Organization',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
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
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        displayName: v.optional(v.string()),
        desc: v.optional(v.string()),
        website: v.optional(v.string()),
        'prefs/associatedDomain': v.optional(v.string()),
        'prefs/externalMembersDisabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'prefs/googleAppsVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'prefs/boardVisibilityRestrict/org': v.optional(v.string()),
        'prefs/boardVisibilityRestrict/private': v.optional(v.string()),
        'prefs/boardVisibilityRestrict/public': v.optional(v.string()),
        'prefs/orgInviteRestrict': v.optional(v.string()),
        'prefs/permissionLevel': v.optional(v.string()),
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
    .input(v.object({ id: TrelloIDSchema })),
  getOrganizationsIdField: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/{field}',
      summary: 'Get field on Organization',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema),
  getOrganizationsIdActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/actions',
      summary: 'Get Actions for Organization',
      description: 'List the actions on a Workspace',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(ActionSchema)),
  getOrganizationsIdBoards: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/boards',
      summary: 'Get Boards in an Organization',
      description: 'List the boards in a Workspace',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.optional(
            v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
            'all',
          ),
        ),
        fields: v.optional(v.optional(BoardFieldsSchema, 'all')),
      }),
    )
    .output(v.array(v.union([BoardSchema]))),
  getOrganizationsIdExports: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/exports',
      summary: "Retrieve Organization's Exports",
      description: 'Retrieve the exports that exist for the given organization',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(ExportSchema)),
  postOrganizationsIdExports: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/exports',
      summary: 'Create Export for Organizations',
      description: 'Kick off CSV export for an organization',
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
            'true',
          ),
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
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(v.union([MemberSchema]))),
  putOrganizationsIdMembers: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members',
      summary: "Update an Organization's Members",
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        email: v.pipe(v.string(), v.email()),
        fullName: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.optional(v.optional(v.picklist(['admin', 'normal']), 'normal')),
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
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(
          v.optional(v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']), 'all'),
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
      }),
    )
    .output(v.array(v.union([MembershipsSchema]))),
  getOrganizationsIdMembershipsIdMembership: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/memberships/{idMembership}',
      summary: 'Get a Membership of an Organization',
      description: 'Get a single Membership for an Organization',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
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
      }),
    )
    .output(v.union([MembershipsSchema])),
  getOrganizationsIdPluginData: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/pluginData',
      summary: 'Get the pluginData Scoped to Organization',
      description: 'Get organization scoped pluginData on this Workspace',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(v.array(v.union([PluginDataSchema]))),
  getOrganizationsIdTags: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/tags',
      summary: 'Get Tags of an Organization',
      description: "List the organization's collections",
      successDescription: 'Success',
    })
    .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
    .output(v.array(v.union([TagSchema]))),
  postOrganizationsIdTags: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/tags',
      summary: 'Create a Tag in Organization',
      description: 'Create a Tag in an Organization',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
    .output(v.union([TagSchema])),
  putOrganizationsIdMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Update a Member of an Organization',
      description: 'Add a member to a Workspace or update their member type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        idMember: v.union([v.string(), TrelloIDSchema]),
        type: v.picklist(['admin', 'normal']),
      }),
    )
    .output(v.union([MemberSchema])),
  deleteOrganizationsIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}',
      summary: 'Remove a Member from an Organization',
      description: 'Remove a member from a Workspace',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.union([
          TrelloIDSchema,
          v.pipe(v.string(), v.description('Name of the organization')),
        ]),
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
      v.object({
        id: TrelloIDSchema,
        idMember: v.union([TrelloIDSchema, v.string()]),
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    .input(v.object({ id: TrelloIDSchema, file: v.optional(v.file()) }))
    .output(v.union([OrganizationSchema])),
  deleteOrganizationsIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/logo',
      summary: 'Delete Logo for Organization',
      description: 'Delete a the logo from a Workspace',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdMembersIdMemberAll: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/members/{idMember}/all',
      summary: 'Remove a Member from an Organization and all Organization Boards',
      description: 'Remove a member from a Workspace and from all Workspace boards',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  deleteOrganizationsIdPrefsAssociatedDomain: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/associatedDomain',
      summary: 'Remove the associated Google Apps domain from a Workspace',
      description: 'Remove the associated Google Apps domain from a Workspace',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdPrefsOrgInviteRestrict: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/prefs/orgInviteRestrict',
      summary: 'Delete the email domain restriction on who can be invited to the Workspace',
      description: 'Remove the email domain restriction on who can be invited to the Workspace',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema })),
  deleteOrganizationsIdTagsIdTag: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}/tags/{idTag}',
      summary: "Delete an Organization's Tag",
      description: "Delete an organization's tag",
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), idTag: v.string() })),
  getOrganizationsIdNewBillableGuestsIdBoard: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/newBillableGuests/{idBoard}',
      summary: 'Get Organizations new billable guests',
      description: 'Used to check whether the given board has new billable guests on it.',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}/',
      summary: 'Get a Plugin',
      description: 'Get plugins',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
    .output(PluginSchema),
  putPluginsId: oc
    .route({
      method: 'PUT',
      path: '/plugins/{id}/',
      summary: 'Update a Plugin',
      description: 'Update a Plugin',
      successDescription: 'Success',
    })
    .input(v.object({ id: TrelloIDSchema }))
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
      v.object({
        idPlugin: TrelloIDSchema,
        description: v.optional(
          v.pipe(v.string(), v.description('The description to show for the given locale')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
        ),
        overview: v.optional(
          v.pipe(v.string(), v.description('The overview to show for the given locale.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name to use for the given locale.')),
        ),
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
    .input(v.object({ id: TrelloIDSchema })),
  putPluginsIdPluginListingsIdListing: oc
    .route({
      method: 'PUT',
      path: '/plugins/{idPlugin}/listings/{idListing}',
      summary: "Updating Plugin's Listing",
      description: 'Update an existing listing for your Power-Up',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        description: v.optional(
          v.pipe(v.string(), v.description('The description to show for the given locale')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
        ),
        overview: v.optional(
          v.pipe(v.string(), v.description('The overview to show for the given locale.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name to use for the given locale.')),
        ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16834)),
        idBoards: v.optional(v.union([v.literal('mine'), TrelloIDSchema])),
        idOrganizations: v.optional(v.string()),
        idCards: v.optional(v.string()),
        modelTypes: v.optional(v.optional(v.string(), 'all')),
        board_fields: v.optional(v.optional(v.string(), 'name,idOrganization')),
        boards_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        board_organization: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        cards_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cards_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.maxValue(100),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        card_board: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_list: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_members: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_stickers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        card_attachments: v.optional(v.optional(v.string(), 'false')),
        organization_fields: v.optional(v.optional(v.string(), 'name,displayName')),
        organizations_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash,fullName,initials,username,confirmed'),
        ),
        members_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        partial: v.optional(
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
    .output(v.array(v.union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema]))),
  getSearchMembers: oc
    .route({
      method: 'GET',
      path: '/search/members/',
      summary: 'Search for Members',
      description: 'Search for Trello members.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16394)),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(20),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
        idBoard: v.optional(TrelloIDSchema),
        idOrganization: v.optional(TrelloIDSchema),
        onlyOrgMembers: v.optional(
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
    .output(v.array(MemberSchema)),
  getTokensToken: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}',
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        token: v.string(),
        fields: v.optional(v.optional(TokenFieldsSchema, 'all')),
        webhooks: v.optional(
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
      v.object({ token: v.string(), fields: v.optional(v.optional(MemberFieldsSchema, 'all')) }),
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
    .input(v.object({ token: v.string() }))
    .output(v.array(WebhookSchema)),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        token: v.string(),
        description: v.optional(v.string()),
        callbackURL: v.pipe(v.string(), v.url()),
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
    .input(v.object({ token: v.string(), idWebhook: TrelloIDSchema }))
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
      v.object({
        token: v.string(),
        idWebhook: TrelloIDSchema,
        description: v.optional(v.string()),
        callbackURL: v.optional(v.pipe(v.string(), v.url())),
        idModel: v.optional(TrelloIDSchema),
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
    .input(v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
  deleteTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/',
      summary: 'Delete a Token',
      description: 'Delete a token.',
      successDescription: 'Success',
    })
    .input(v.object({ token: v.string() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks/',
      summary: 'Create a Webhook',
      description: 'Create a new webhook.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        callbackURL: v.pipe(v.string(), v.url()),
        idModel: TrelloIDSchema,
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ id: TrelloIDSchema }))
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
      v.object({
        id: TrelloIDSchema,
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        callbackURL: v.optional(v.pipe(v.string(), v.url())),
        idModel: v.optional(TrelloIDSchema),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ id: TrelloIDSchema })),
  getWebhooksIdField: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}/{field}',
      summary: 'Get a field on a Webhook',
      description: 'Get a field on a Webhook',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist([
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
