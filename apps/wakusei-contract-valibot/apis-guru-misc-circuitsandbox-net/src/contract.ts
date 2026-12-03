import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantsListSchema,
  ConversationSchema,
  ConversationSearchResultSchema,
  ConversationsPageSchema,
  DirectoryResultSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  IncomingWebhookSchema,
  LabelIdsSchema,
  LabelSchema,
  ParticipantAddResultSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultLargeSchema,
  ParticipantsSearchResultSchema,
  PinnedTopicSchema,
  PresenceSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
  UserSchema,
  WebHookSchema,
} from './components'

export const contract = {
  getConversations: oc
    .route({
      method: 'GET',
      path: '/conversations',
      tags: ['Conversations'],
      summary: 'Gets a list of conversations',
      description:
        'Gets a list of conversations and communities the authenticated user participates in.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The matching conversations',
    })
    .input(
      v.object({
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE')),
        results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(v.array(ConversationSchema)),
  getConversationsByIds: oc
    .route({
      method: 'GET',
      path: '/conversations/byIds',
      tags: ['Conversations'],
      summary: 'Gets conversations',
      description: 'Gets conversation based on the given IDs.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'List of existing conversations successfully retrieved.',
    })
    .input(
      v.object({
        convIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    )
    .output(v.array(ConversationSchema)),
  getConversationsCommunity: oc
    .route({
      method: 'GET',
      path: '/conversations/community',
      tags: ['Conversations'],
      summary: 'Gets a list of communities',
      description:
        'Gets a list of communities. This endpoint can be used to explore the communities the authenticated user could join.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The matching conversations',
    })
    .input(
      v.object({
        sort: v.optional(
          v.optional(
            v.picklist(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY']),
            'ALPHABETICALLY',
          ),
        ),
        order: v.optional(v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING')),
        includeOwn: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(v.array(ConversationSchema)),
  postConversationsCommunity: oc
    .route({
      method: 'POST',
      path: '/conversations/community',
      tags: ['Conversations'],
      summary: 'Creates a community conversation',
      description:
        'Creates a community. Communities are open conversations that anyone in a Circuit domain (tenant) can join without having to be added by another user.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription:
        'The conversation was created successfully and can be accessed via the conversation ID',
    })
    .output(ConversationSchema),
  putConversationsCommunityConvId: oc
    .route({
      method: 'PUT',
      path: '/conversations/community/{convId}',
      tags: ['Conversations'],
      summary: 'Updates the information of a community',
      description:
        'Updates the information of the given community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the updated conversation object with the new topic / description',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  postConversationsCommunityConvIdJoin: oc
    .route({
      method: 'POST',
      path: '/conversations/community/{convId}/join',
      tags: ['Conversations'],
      summary: 'Adds the authenticated user to a community',
      description:
        'Adds the authenticated user to the given community (i.e., allows the user to join this community). Contrary to the operation of adding a new participant, this operation can only be performed by a user who is not yet a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the conversation object to which the participants was added',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  postConversationsCommunityConvIdParticipants: oc
    .route({
      method: 'POST',
      path: '/conversations/community/{convId}/participants',
      tags: ['Conversations'],
      summary: 'Adds participants to a community',
      description:
        'Adds one or more participants to the given community. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the conversation object to which the participants were added.',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  deleteConversationsCommunityConvIdParticipants: oc
    .route({
      method: 'DELETE',
      path: '/conversations/community/{convId}/participants',
      tags: ['Conversations'],
      summary: 'Removes participants from a community',
      description:
        'Removes one or more participants from the given community. The last participant of a community cannot be removed. This operation can only be performed by a user who is already a member of the community.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the conversation object from which the participants were removed.',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participants: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    )
    .output(ConversationSchema),
  getConversationsConversationdetails: oc
    .route({
      method: 'GET',
      path: '/conversations/conversationdetails',
      tags: ['Conversations'],
      summary: 'Gets the conference details for multiple conversations',
      description:
        'Gets the conference details of the given conversations. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The join details.',
    })
    .input(
      v.object({
        convIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    )
    .output(v.array(ConversationDetailsSchema)),
  getConversationsDirect: oc
    .route({
      method: 'GET',
      path: '/conversations/direct',
      tags: ['Conversations'],
      summary: 'Checks for a 1-to-1 conversation',
      description:
        'Checks if a 1-to-1 conversation between the authenticated user and the user with the provided userId exists.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The conversation was found and can be accessed via the conversation ID',
    })
    .input(v.object({ participant: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  postConversationsDirect: oc
    .route({
      method: 'POST',
      path: '/conversations/direct',
      tags: ['Conversations'],
      summary: 'Creates a 1-to-1 conversation',
      description:
        'Creates a 1-to-1 conversation between the authenticated user and the user with the provided userId. In case there is already an existing 1-to-1 conversation between these users, the endpoint returns the existing conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription:
        'The conversation was created successfully and can be accessed via the conversation ID',
    })
    .output(ConversationSchema),
  getConversationsFavorite: oc.route({
    method: 'GET',
    path: '/conversations/favorite',
    tags: ['Conversations'],
    summary: 'Gets favorite conversations',
    description:
      'Gets the conversationIds which are marked as favorites.\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'A list of marked conversations or an empty response.',
  }),
  postConversationsGroup: oc
    .route({
      method: 'POST',
      path: '/conversations/group',
      tags: ['Conversations'],
      summary: 'Creates a group conversation',
      description:
        'Creates a group conversation between three or more users. The authenticated user is directly added to this conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription:
        'The conversation was created successfully and can be accessed via the conversation ID',
    })
    .output(ConversationSchema),
  putConversationsGroupConvId: oc
    .route({
      method: 'PUT',
      path: '/conversations/group/{convId}',
      tags: ['Conversations'],
      summary: 'Updates the information of a group conversation',
      description:
        'Updates the information of the given group conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the updated conversation object with the new topic',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  postConversationsGroupConvIdParticipants: oc
    .route({
      method: 'POST',
      path: '/conversations/group/{convId}/participants',
      tags: ['Conversations'],
      summary: 'Adds participants to a group conversation',
      description:
        'Adds one or more participants to the given group conversation. This operation can only be performed by a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the conversation object to which the participants were added.',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  deleteConversationsGroupConvIdParticipants: oc
    .route({
      method: 'DELETE',
      path: '/conversations/group/{convId}/participants',
      tags: ['Conversations'],
      summary: 'Removes participants from a group conversation',
      description:
        'Removes one or more participants from the given group conversation. The last participant of a group conversation cannot be removed. This operation can only be performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Gets the conversation object from which the participants were removed.',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participants: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    )
    .output(ConversationSchema),
  getConversationsLabelLabelId: oc
    .route({
      method: 'GET',
      path: '/conversations/label/{labelId}',
      tags: ['Conversations'],
      summary: 'Returns conversations with a certain label',
      description:
        'Returns conversations with matching labels and paginated \nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'Returns a list of conversations that are tagged with a certain label',
    })
    .input(
      v.object({
        labelId: v.pipe(v.string(), v.maxCodePoints(2048)),
        nextPagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ConversationsPageSchema),
  getConversationsMessagesFlag: oc.route({
    method: 'GET',
    path: '/conversations/messages/flag',
    tags: ['Conversations'],
    summary: 'Gets a list of the flagged messages',
    description:
      'Gets a list of all the messages the authenticated user has flagged. This endpoint should be used carefully in case where the authenticated user has a lot of flagged messages.\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Gets the list of flagged items',
  }),
  getConversationsMessagesItemId: oc
    .route({
      method: 'GET',
      path: '/conversations/messages/{itemId}',
      tags: ['Conversations'],
      summary: 'Returns a text item',
      description: 'Returns a text item for a given item id\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The item was successful returned',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationItemSchema),
  postConversationsModerateConvId: oc
    .route({
      method: 'POST',
      path: '/conversations/moderate/{convId}',
      tags: ['Conversations'],
      summary: 'Set conversation moderated',
      description:
        'Set a conversation in moderatd mode. Moderators can be added and removed\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      successDescription: 'The conversation is in moderated mode',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getConversationsResolveinvitetoken: oc
    .route({
      method: 'GET',
      path: '/conversations/resolveinvitetoken',
      tags: ['Conversations'],
      summary: 'Resolves an invite token to a conversation',
      description: 'Resolves an invite token to a conversation\nOauthScopes: READ_CONVERSATIONS',
      successDescription:
        'Returns the conversation object that belongs to the invite token if you are member of the conversation',
    })
    .input(v.object({ token: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  getConversationsSearch: oc
    .route({
      method: 'GET',
      path: '/conversations/search',
      tags: ['Conversations'],
      summary: 'Performs a conversation search',
      description:
        'Performs a search for conversation content. A maximum of 100 conversations is returned. If you hit this limit you should refine the search term.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'A list of conversations and items that match the term',
    })
    .input(
      v.object({
        term: v.pipe(v.string(), v.maxCodePoints(2048)),
        includeItemIds: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        scope: v.optional(
          v.optional(
            v.picklist([
              'FILES',
              'PEOPLE',
              'MEMBERS',
              'MESSAGES',
              'SENTBY',
              'ALL',
              'CONVERSATIONS',
              'LABEL',
              'FILTER',
            ]),
            'ALL',
          ),
        ),
      }),
    )
    .output(ConversationSearchResultSchema),
  postConversationsUnmoderateConvId: oc
    .route({
      method: 'POST',
      path: '/conversations/unmoderate/{convId}',
      tags: ['Conversations'],
      summary: 'Set conversation unmoderated',
      description:
        'Set a conversation to unmoderatd mode\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      successDescription: 'The conversation is in unmoderated mode',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getConversationsConvId: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}',
      tags: ['Conversations'],
      summary: 'Gets a conversation',
      description: 'Gets a conversation based on the given ID.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'Gets the conversation object',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationSchema),
  postConversationsConvIdArchive: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/archive',
      tags: ['Conversations'],
      summary: 'Archives conversation',
      description: 'Archives a conversation by muting it\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'The conversation was successfully archived',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  deleteConversationsConvIdArchive: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/archive',
      tags: ['Conversations'],
      summary: 'Unmute conversation',
      description:
        'The conversation will no longer be archived but active again\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'The conversation was successfully unmarked',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getConversationsConvIdConversationdetails: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}/conversationdetails',
      tags: ['Conversations'],
      summary: 'Gets the conference details of a conversation',
      description:
        'Gets the conference details of the given conversation. Conference details include the URL, which is used to join the conference through a web or mobile application, as well as the dial-in phone numbers and conference PIN, which are used to join the conference by phone.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The join details.',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationDetailsSchema),
  postConversationsConvIdFavorite: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/favorite',
      tags: ['Conversations'],
      summary: 'Adds a conversation to the favorites',
      description:
        'Adds a conversation to the favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'The conversation was successfully marked',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  deleteConversationsConvIdFavorite: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/favorite',
      tags: ['Conversations'],
      summary: 'Removes a conversation from favorites',
      description:
        'Removes a conversation from favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'The conversation was successfully unmarked',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getConversationsConvIdItems: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}/items',
      tags: ['Conversations'],
      summary: 'Gets a list of conversation items',
      description: 'Gets a list of conversation items.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The matching conversation items',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE')),
        results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(v.array(ConversationItemSchema)),
  postConversationsConvIdLabel: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/label',
      tags: ['Conversations'],
      summary: 'Adds a label to a conversation',
      description:
        'Adds a label to a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      successDescription: 'The label was successfully added',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(LabelSchema),
  deleteConversationsConvIdLabelLabelId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/label/{labelId}',
      tags: ['Conversations'],
      summary: 'Removes a label from a conversation',
      description:
        'Removes a label from a conversation, you can search and organize your conversations based on these labels\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'The label was successfully removed',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        labelId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(LabelSchema),
  postConversationsConvIdMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/messages',
      tags: ['Conversations'],
      summary: 'Adds a message to a conversation',
      description:
        'Adds a message to the given conversation. This operation can be only performed on behalf of a user who is already a member of the conversation.\nOauthScopes: WRITE_CONVERSATIONS, CREATE_CONVERSATIONS_CONTENT',
      successDescription: 'Gets the new text item object',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ConversationItemSchema),
  getConversationsConvIdMessagesFlag: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}/messages/flag',
      tags: ['Conversations'],
      summary: 'Gets a list of the flagged messages of a conversation',
      description:
        'Gets a list of all the flagged messages in the given conversation.\nOauthScopes: READ_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      successDescription: 'Gets the list of flagged items',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(ConversationItemSchema)),
  postConversationsConvIdMessagesItemId: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/messages/{itemId}',
      tags: ['Conversations'],
      summary: 'Adds a message to an item',
      description:
        'Adds a message to the existing item. The added message will be a child item of the message with the given itemId.\nOauthScopes: WRITE_CONVERSATIONS',
      successDescription: 'Gets the new text item object',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema),
  putConversationsConvIdMessagesItemId: oc
    .route({
      method: 'PUT',
      path: '/conversations/{convId}/messages/{itemId}',
      tags: ['Conversations'],
      summary: 'Updates a message',
      description:
        'Updates the content or subject of the existing message. Only the creator of the message is allowed to perform this operation.\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      successDescription: 'Gets the modified text item object',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema),
  deleteConversationsConvIdMessagesItemId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/messages/{itemId}',
      tags: ['Conversations'],
      summary: 'Deletes a message from a conversation',
      description:
        "Marks a message in the given conversation as deleted. Deleted messages are still part of the conversation, but their content is no more visible. This operation can only be performed on behalf of the message's creator.\nOauthScopes: WRITE_CONVERSATIONS, DELETE_CONVERSATIONS_CONTENT",
      successDescription: 'Gets the deleted text item object',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationItemSchema),
  postConversationsConvIdMessagesItemIdFlag: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/messages/{itemId}/flag',
      tags: ['Conversations'],
      summary: 'Adds a flag to a message in a conversation',
      description:
        'Adds a flag to the given message in the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      successDescription: 'The item was successful flagged',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  deleteConversationsConvIdMessagesItemIdFlag: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/messages/{itemId}/flag',
      tags: ['Conversations'],
      summary: 'Removes the flag from a message',
      description:
        'Removes the flag from a given message that is posted to the given conversation.\nOauthScopes: WRITE_CONVERSATIONS, ORGANIZE_CONVERSATIONS',
      successDescription: 'The flagged state of item was successfully removed',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  postConversationsConvIdMessagesItemIdLike: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/messages/{itemId}/like',
      tags: ['Conversations'],
      summary: 'Adds a "like" to a message',
      description:
        'Adds a "like" to the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      successDescription: 'The item was successful liked',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  deleteConversationsConvIdMessagesItemIdLike: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/messages/{itemId}/like',
      tags: ['Conversations'],
      summary: 'Removes a "like" from a message',
      description:
        'Removes a "like" from the given message in the given conversation\nOauthScopes: WRITE_CONVERSATIONS, UPDATE_CONVERSATION_CONTENT',
      successDescription: 'The item was successful unliked',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  postConversationsConvIdModerators: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/moderators',
      tags: ['Conversations'],
      summary: 'Add moderators',
      description:
        'Adds a list of moderators to a conversation\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'The moderators were successfully added',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  deleteConversationsConvIdModerators: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/moderators',
      tags: ['Conversations'],
      summary: 'Remove moderators',
      description:
        'Removes a list of moderators from a conversation\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
      successDescription: 'The moderators were successfully removed',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getConversationsConvIdParticipants: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}/participants',
      tags: ['Conversations'],
      summary: 'Performs a list of participants',
      description:
        'Performs a search for participants. The max number of participants is configurable. If more participants are available a search pointer is returned for consecutive calls.\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'A list of conversations and items that match the term',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(25),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        type: v.optional(
          v.optional(v.picklist(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT']), 'REGULAR'),
        ),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(ConversationParticipantsListSchema)),
  getConversationsConvIdPins: oc
    .route({
      method: 'GET',
      path: '/conversations/{convId}/pins',
      tags: ['Conversations'],
      summary: 'Returns pinned topics of a conversation',
      description: 'Returns pinned topics of a conversation\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'The pinned topics',
    })
    .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(PinnedTopicSchema)),
  postConversationsConvIdPinsItemId: oc
    .route({
      method: 'POST',
      path: '/conversations/{convId}/pins/{itemId}',
      tags: ['Conversations'],
      summary: 'Pins a topic of a conversation',
      description: 'Pins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'Returns the pinned conversation conversation after pinning a topic',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationSchema),
  deleteConversationsConvIdPinsItemId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{convId}/pins/{itemId}',
      tags: ['Conversations'],
      summary: 'Unpins a topic of a conversation',
      description: 'Unpins a topic of a conversation\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'Returns the pinned conversation conversation after unpinning a topic',
    })
    .input(
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(ConversationSchema),
  getRtcSessions: oc.route({
    method: 'GET',
    path: '/rtc/sessions',
    tags: ['RTC'],
    summary: 'Gets a list of active sessions',
    description: 'Gets a list of active RTCsessions\nOauthScopes: CALLS',
    successDescription: 'The list of active RTCsessions was returned',
  }),
  getSpaces: oc
    .route({
      method: 'GET',
      path: '/spaces',
      tags: ['Spaces'],
      summary: 'Get the spaces',
      description: 'Get the spaces\nOauthScopes: READ_SPACE',
      successDescription: 'Spaces successfully retrieved.',
    })
    .input(
      v.object({
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(255),
          ),
        ),
      }),
    )
    .output(GetSpacesResultSchema),
  postSpacesCreate: oc
    .route({
      method: 'POST',
      path: '/spaces/create',
      tags: ['Spaces'],
      summary: 'Create a space',
      description: 'Create a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      successDescription: 'Space successfully created.',
    })
    .output(ParticipantSpaceWrapperSchema),
  getSpacesDirectory: oc
    .route({
      method: 'GET',
      path: '/spaces/directory',
      tags: ['Spaces'],
      summary: 'Get the directory',
      description: 'Get the directory by a search query in ordered way\nOauthScopes: READ_SPACE',
      successDescription: 'Spaces successfully retrieved.',
    })
    .input(
      v.object({
        sortBy: v.optional(
          v.picklist(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE']),
          'LAST_CONTENT',
        ),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filter: v.optional(
          v.picklist(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED']),
          'NONE',
        ),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(DirectoryResultSchema),
  getSpacesExistsName: oc
    .route({
      method: 'GET',
      path: '/spaces/exists/{name}',
      tags: ['Spaces'],
      summary: 'Space name exists',
      description:
        'Find out if a space name already exists for non-secret spaces.\nOauthScopes: READ_SPACE',
      successDescription:
        'Check performed successfully, returning true if found, false if not found.',
    })
    .input(v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesFlagItemId: oc
    .route({
      method: 'PUT',
      path: '/spaces/flag/{itemId}',
      tags: ['Spaces'],
      summary: 'flag a space item',
      description: 'flag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Space item successfully flagged',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getSpacesFlagged: oc
    .route({
      method: 'GET',
      path: '/spaces/flagged',
      tags: ['Spaces'],
      summary: 'Get flagged items',
      description: 'Get flagged items\nOauthScopes: READ_SPACE',
      successDescription: 'Flagged items successfully retrieved',
    })
    .input(
      v.object({
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(FlaggedItemsResultSchema),
  getSpacesIds: oc
    .route({
      method: 'GET',
      path: '/spaces/ids',
      tags: ['Spaces'],
      summary: 'Get the spaces by their ids',
      description: 'Get the spaces by their ids\nOauthScopes: READ_SPACE',
      successDescription: 'Spaces successfully retrieved.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    )
    .output(GetSpacesResultSchema),
  deleteSpacesItemItemId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/item/{itemId}',
      tags: ['Spaces'],
      summary: 'deletes a space item',
      description: 'deletes a space item\nOauthScopes: WRITE_SPACE, DELETE_SPACE_CONTENT',
      successDescription: 'the deletion was a success',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesLikeItemId: oc
    .route({
      method: 'PUT',
      path: '/spaces/like/{itemId}',
      tags: ['Spaces'],
      summary: 'Like a space item',
      description: 'Like a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Space item successfully liked',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getSpacesLikesItemId: oc
    .route({
      method: 'GET',
      path: '/spaces/likes/{itemId}',
      tags: ['Spaces'],
      summary: 'Get the likes of an item',
      description: 'Get the likes of an item\nOauthScopes: READ_SPACE',
      successDescription: 'Likes successfully retrieved',
    })
    .input(
      v.object({
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ParticipantsLikeResultSchema),
  putSpacesSearchAddRecent: oc.route({
    method: 'PUT',
    path: '/spaces/search/add/recent',
    tags: ['Spaces'],
    summary: 'Add recent search ',
    description:
      'Add recent search of a client to search controller.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
    successDescription: 'Search successfully added.',
  }),
  putSpacesSearchCancelSearchId: oc
    .route({
      method: 'PUT',
      path: '/spaces/search/cancel/{searchId}',
      tags: ['Spaces'],
      summary: 'Cancels a space search of a client.',
      description: 'Cancels a space search of a client.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Search successfully cancelled.',
    })
    .input(v.object({ searchId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getSpacesSearchRecent: oc.route({
    method: 'GET',
    path: '/spaces/search/recent',
    tags: ['Spaces'],
    summary: 'Retrieve recent space searches',
    description: 'Retrieve recent space searches for a user.\nOauthScopes: READ_SPACE',
    successDescription: 'Recent searches successfully retrieved (or none available).',
  }),
  getSpacesSearchStartBasic: oc
    .route({
      method: 'GET',
      path: '/spaces/search/startBasic',
      tags: ['Spaces'],
      summary: 'starts a basic search in spaces',
      description: 'starts a basic search in spaces\nOauthScopes: READ_SPACE',
      successDescription: 'search successfully executed',
    })
    .input(
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        prioritySpaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
        ),
      }),
    )
    .output(BasicSearchResultSchema),
  getSpacesSearchStartDetailed: oc
    .route({
      method: 'GET',
      path: '/spaces/search/startDetailed',
      tags: ['Spaces'],
      summary: 'starts a detailed search in a space',
      description: 'starts a detailed search in a space\nOauthScopes: READ_SPACE',
      successDescription: 'search successfully executed',
    })
    .input(
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchId: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(SpaceSearchResultDetailedBackSchema)),
  putSpacesTopicTopicIdUpdateTags: oc
    .route({
      method: 'PUT',
      path: '/spaces/topic/{topicId}/updateTags',
      tags: ['Spaces'],
      summary: 'Update tags',
      description: 'Update the tags of a topic  \nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'tags successfully updated',
    })
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(SpaceTopicSchema),
  putSpacesUnflagItemId: oc
    .route({
      method: 'PUT',
      path: '/spaces/unflag/{itemId}',
      tags: ['Spaces'],
      summary: 'Unflag a space item',
      description: 'Unflag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Space item successfully unflagged.',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesUnlikeItemId: oc
    .route({
      method: 'PUT',
      path: '/spaces/unlike/{itemId}',
      tags: ['Spaces'],
      summary: 'Unlike a space item',
      description: 'Unlike a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Space item successfully unliked.',
    })
    .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesId: oc
    .route({
      method: 'PUT',
      path: '/spaces/{id}',
      tags: ['Spaces'],
      summary: 'Update a space',
      description: 'Update a space\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Space successfully updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantSpaceWrapperSchema),
  deleteSpacesId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}',
      tags: ['Spaces'],
      summary: 'Delete a space',
      description: 'Delete a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, DELETE_SPACE_CONTENT',
      successDescription: 'Space successfully deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  postSpacesIdJoin: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/join',
      tags: ['Spaces'],
      summary: 'Join a space',
      description: 'Join a space\nOauthScopes: WRITE_SPACE',
      successDescription: 'Space successfully joined',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantSpaceWrapperSchema),
  postSpacesIdLabelsAssign: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/labels/assign',
      tags: ['Spaces'],
      summary: 'Assign labels',
      description: 'Assign labels to space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      successDescription: 'Labels successfully assigned',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(LabelIdsSchema)),
  deleteSpacesIdLabelsUnassign: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/labels/unassign',
      tags: ['Spaces'],
      summary: 'Unassign labels',
      description: 'Unassign labels from a space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      successDescription: 'Labels successfully unassigned',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(LabelIdsSchema)),
  postSpacesIdLeave: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/leave',
      tags: ['Spaces'],
      summary: 'Leave a space',
      description: 'Leave a space\nOauthScopes: WRITE_SPACE',
      successDescription: 'Space successfully left',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  postSpacesIdParticipant: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/participant',
      tags: ['Spaces'],
      summary: 'Add Participant to Space',
      description: 'Add a participant to a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Successfully added participant.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(ParticipantAddResultSchema)),
  postSpacesIdParticipantRemove: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/participant/remove',
      tags: ['Spaces'],
      summary: 'Removes participants from a space',
      description:
        'removes Participants from a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      successDescription: 'participants successfully removed',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getSpacesIdParticipants: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/participants',
      tags: ['Spaces'],
      summary: 'Get the participants of a space',
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      successDescription: 'Participants successfully retrieved',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        sortBy: v.optional(v.picklist(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']), 'NAME'),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filterType: v.picklist(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
        filterValue: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ParticipantsSearchResultSchema),
  getSpacesIdParticipantsPending: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/participants/pending',
      tags: ['Spaces'],
      summary: 'Get the pending participants of a space',
      description:
        'Get the pending participants of a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Pending participants successfully retrieved',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ParticipantsSearchResultSchema),
  getSpacesIdPinnedTopics: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/pinnedTopics',
      tags: ['Spaces'],
      summary: 'Retrieve pinned topics',
      description: 'Retrieve pinned topics of a space\nOauthScopes: READ_SPACE',
      successDescription: 'Pinned topics successfully retrieved (or none available). ',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(SpacePinnedTopicSchema)),
  getSpacesIdSearchParticipantsToAdd: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/searchParticipantsToAdd',
      tags: ['Spaces'],
      summary: 'Finds participants to add to add to a space ',
      description:
        'Finds participants to add to a space \nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      successDescription: 'participants successfully found',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        query: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(v.array(AddParticipantsSearchResultSchema)),
  getSpacesIdSearchSpaceParticipants: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/searchSpaceParticipants',
      tags: ['Spaces'],
      summary: 'Get the participants of a space',
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      successDescription: 'Participants successfully retrieved',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(2048)),
        query: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(v.array(ParticipantsSearchResultLargeSchema)),
  putSpacesIdUpdateTimestamp: oc
    .route({
      method: 'PUT',
      path: '/spaces/{id}/updateTimestamp',
      tags: ['Spaces'],
      summary: 'Update read timestamp',
      description: 'Update read timestamp\nOauthScopes: READ_SPACE, WRITE_SPACE',
      successDescription: 'Read timestamp successfully updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesSpaceIdParticipant: oc
    .route({
      method: 'PUT',
      path: '/spaces/{spaceId}/participant',
      tags: ['Spaces'],
      summary: 'Update participant',
      description:
        'Update participant in space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      successDescription: 'Role successfully updated',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getSpacesSpaceIdParticipantImport: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/participant/import/',
      tags: ['Spaces'],
      summary: 'missing documentation',
      description: 'missing documentation\nOauthScopes: READ_SPACE',
      successDescription: 'missing documentation',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(ParticipantsImportDataResultSchema),
  postSpacesSpaceIdParticipantRequest: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/participant/request',
      tags: ['Spaces'],
      summary: 'request access for a space',
      description: 'request access for a space\nOauthScopes: READ_SPACE',
      successDescription: 'request is recieved',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  postSpacesSpaceIdParticipantParticipantIdDeny: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/participant/{participantId}/deny',
      tags: ['Spaces'],
      summary: 'Deny access for a space',
      description: 'Deny access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Access denied',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  postSpacesSpaceIdParticipantParticipantIdGrant: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/participant/{participantId}/grant',
      tags: ['Spaces'],
      summary: 'grant access for a space',
      description: 'grant access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'access granted',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  postSpacesSpaceIdTopic: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/topic',
      tags: ['Spaces'],
      summary: 'creates a new space topic',
      description:
        'creates a new space topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      successDescription: 'returns the created topic',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(SpaceTopicSchema),
  getSpacesSpaceIdTopicTopicId: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/topic/{topicId}',
      tags: ['Spaces'],
      summary: 'Gets space replies and a topic',
      description: 'Gets a number of Space replies with a matching topic\nOauthScopes: READ_SPACE',
      successDescription: 'Returns the replies with a topic',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        numberOfReplies: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(SpaceTopicWithRepliesSchema),
  putSpacesSpaceIdTopicTopicId: oc
    .route({
      method: 'PUT',
      path: '/spaces/{spaceId}/topic/{topicId}',
      tags: ['Spaces'],
      summary: 'Updates a topic',
      description: 'Updates a topic\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'Returns the updated space topic',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceTopicSchema),
  getSpacesSpaceIdTopicTopicIdReply: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/topic/{topicId}/reply',
      tags: ['Spaces'],
      summary: 'Gets space replies',
      description: 'Gets a number of Space replies\nOauthScopes: READ_SPACE',
      successDescription: 'Returns the replies',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(SpaceReplySchema),
  postSpacesSpaceIdTopicTopicIdReply: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/topic/{topicId}/reply',
      tags: ['Spaces'],
      summary: 'creates a reply to a topic',
      description: 'creates a reply to a topic\nOauthScopes: WRITE_SPACE',
      successDescription: 'returns the created reply',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceReplySchema),
  putSpacesSpaceIdTopicTopicIdReplyReplyId: oc
    .route({
      method: 'PUT',
      path: '/spaces/{spaceId}/topic/{topicId}/reply/{replyId}',
      tags: ['Spaces'],
      summary: 'Updates a space reply',
      description: 'Updates a space reply\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      successDescription: 'The updated space reply',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        replyId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    )
    .output(SpaceReplySchema),
  getSpacesSpaceIdTopics: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/topics',
      tags: ['Spaces'],
      summary: 'Gets space topics',
      description: 'Gets a number of Space topics\nOauthScopes: READ_SPACE',
      successDescription: 'Returns the the topics',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(255),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(v.array(SpaceTopicSchema)),
  putSpacesSpaceIdWelcomeboxContent: oc
    .route({
      method: 'PUT',
      path: '/spaces/{spaceId}/welcomebox/{content}',
      tags: ['Spaces'],
      summary: 'Update content of welcome box',
      description:
        'Update content of the welcome box of a space\nOauthScopes: MANAGE_SPACE, WRITE_SPACE',
      successDescription: 'missing documentation',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        content: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
  putSpacesTopicIdPin: oc
    .route({
      method: 'PUT',
      path: '/spaces/{topicId}/pin',
      tags: ['Spaces'],
      summary: 'Pin a topic',
      description: 'Pin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Topic successfully pinned.',
    })
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  putSpacesTopicIdUnpin: oc
    .route({
      method: 'PUT',
      path: '/spaces/{topicId}/unpin',
      tags: ['Spaces'],
      summary: 'Unpin a topic',
      description: 'Unpin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      successDescription: 'Topic successfully unpinned.',
    })
    .input(v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  getTelephonyDeviceInfos: oc.route({
    method: 'GET',
    path: '/telephony/deviceInfos',
    tags: ['Telephony'],
    summary: 'Get devices infos',
    description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
    successDescription: 'Device infos successfully retrieved',
  }),
  getTelephonyTelephonyConversationId: oc.route({
    method: 'GET',
    path: '/telephony/telephonyConversationId',
    tags: ['Telephony'],
    summary: 'Get telephony conversation id',
    description:
      'Get telephony conversation id for requesting client\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Telephony conversation id successfully retrieved',
  }),
  getTelephonyTelephonyConversationIdJournal: oc
    .route({
      method: 'GET',
      path: '/telephony/{telephonyConversationId}/journal',
      tags: ['Telephony'],
      summary: 'Get journal',
      description: 'Get telephony journal\nOauthScopes: READ_CONVERSATIONS',
      successDescription: 'Journal successfully retrieved',
    })
    .input(
      v.object({
        telephonyConversationId: v.pipe(v.string(), v.maxCodePoints(2048)),
        timestamp: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0, maximum: 9223372036854776000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0),
                v.maxValue(9223372036854776000),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        numberOfEntries: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        direction: v.optional(v.optional(v.picklist(['AFTER', 'BEFORE', 'BOTH']), 'AFTER')),
        journalFilter: v.optional(
          v.optional(
            v.picklist([
              'ALL',
              'MISSED',
              'DIALED',
              'RECEIVED',
              'DIVERTED',
              'VOICEMAILS',
              'UNHERAD_VOICEMAILS',
            ]),
            'ALL',
          ),
        ),
      }),
    )
    .output(v.array(ConversationItemSchema)),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Search for users',
      description: 'Search for users based on an email address or username\nOauthScopes: READ_USER',
      successDescription: 'The users which match the search criteria',
    })
    .input(v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(UserSchema)),
  getUsersLabels: oc.route({
    method: 'GET',
    path: '/users/labels',
    tags: ['Users'],
    summary: 'Returns all user labels',
    description:
      'Returns all labels of the user that were defined either explicit or implicit via assignment to conversations.\nOauthScopes: READ_USER_PROFILE, ORGANIZE_CONVERSATIONS',
    successDescription: 'List of labels',
  }),
  postUsersLabels: oc
    .route({
      method: 'POST',
      path: '/users/labels',
      tags: ['Conversations'],
      summary: 'Add a user label',
      description:
        'Add a label to the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      successDescription: 'The label was successfully added',
    })
    .output(LabelSchema),
  deleteUsersLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/users/labels/{labelId}',
      tags: ['Conversations'],
      summary: 'Remove a user label',
      description:
        'Remove a label from the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
      successDescription: 'The label was successfully removed',
    })
    .input(v.object({ labelId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(LabelSchema),
  getUsersList: oc
    .route({
      method: 'GET',
      path: '/users/list',
      tags: ['Users'],
      summary: 'Search multiple users.',
      description: 'Search multiple users given by id or email address.\nOauthScopes: READ_USER',
      successDescription: 'At least one user was found and returned in a list',
    })
    .input(
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
        returnFullUserInfo: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        secondaryLookup: v.optional(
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
    .output(v.array(UserSchema)),
  getUsersPresence: oc
    .route({
      method: 'GET',
      path: '/users/presence',
      tags: ['Users'],
      summary: 'Gets the presence status',
      description:
        'Gets the presence status of the users whose IDs or email addresses are given.\nOauthScopes: READ_USER',
      successDescription: 'The presence states',
    })
    .input(
      v.object({
        userIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    )
    .output(v.array(PresenceSchema)),
  putUsersPresence: oc
    .route({
      method: 'PUT',
      path: '/users/presence',
      tags: ['Users'],
      summary: 'Updates the presence status',
      description:
        'Updates the presence status of the authenticated user.\nOauthScopes: WRITE_USER_PROFILE, MANAGE_PRESENCE',
      successDescription: 'The presence states',
    })
    .output(PresenceSchema),
  getUsersProfile: oc.route({
    method: 'GET',
    path: '/users/profile',
    tags: ['Users'],
    summary: "Gets the authenticated user's profile information",
    description:
      "Gets the authenticated user's profile information.\nOauthScopes: READ_USER_PROFILE",
    successDescription: "Gets the authenticated user's profile information",
  }),
  putUsersProfile: oc
    .route({
      method: 'PUT',
      path: '/users/profile',
      tags: ['Conversations'],
      summary: 'Updates the user profile',
      description:
        'Updates the user profile of the authenticated user\nOauthScopes: WRITE_USER_PROFILE',
      successDescription: 'The modified user object.',
    })
    .output(UserSchema),
  getUsersSupportinfo: oc.route({
    method: 'GET',
    path: '/users/supportinfo',
    tags: ['Users'],
    summary: 'Gets the support information',
    description:
      'Gets the support information for the tenant of the requesting user\nOauthScopes: READ_USER_PROFILE',
    successDescription: 'The operation was successful, the support information returned',
  }),
  getUsersEmailAddressGetUserByEmail: oc
    .route({
      method: 'GET',
      path: '/users/{emailAddress}/getUserByEmail',
      tags: ['Users'],
      summary: 'Get user by email',
      description: 'Get user by first or secondary email address\nOauthScopes: READ_USER_PROFILE',
      successDescription: 'User successfully retrieved',
    })
    .input(
      v.object({
        emailAddress: v.pipe(v.string(), v.maxCodePoints(2048)),
        secondaryLookup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(UserSchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: "Gets the user's profile information",
      description:
        'Gets the profile information of the user with the given ID.\nOauthScopes: READ_USER',
      successDescription: 'The operation was successful, the user profile is returned',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(UserSchema),
  getUsersIdPresence: oc
    .route({
      method: 'GET',
      path: '/users/{id}/presence',
      tags: ['Users'],
      summary: 'Gets the presence status',
      description:
        'Gets the presence status of the users whose ID or email address is given.\nOauthScopes: READ_USER',
      successDescription: 'The presence state',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(PresenceSchema),
  getWebhooks: oc.route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Outgoing Webhooks'],
    summary: 'Gets a list of webHooks',
    description:
      'Gets the list of webHooks registered for this user or API.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successDescription: 'The list of registered webHooks',
  }),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Outgoing Webhooks'],
      summary: 'Registers a WebHook',
      description:
        'Registers the webHook with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      successStatus: 201,
      successDescription: 'The webHook was successfully registered',
    })
    .output(WebHookSchema),
  deleteWebhooks: oc.route({
    method: 'DELETE',
    path: '/webhooks',
    tags: ['Outgoing Webhooks'],
    summary: 'Removes all webHooks',
    description:
      'Unregisters all webHooks of the authenticated user\nOauthScopes: READ_CONVERSATIONS, READ_USER',
    successStatus: 204,
    successDescription: 'The operation was successful',
  }),
  postWebhooksIncomingCreateConversationId: oc
    .route({
      method: 'POST',
      path: '/webhooks/incoming/create/{conversationId}',
      tags: ['Incoming Webhooks'],
      summary: 'Create a new webhook for existing conversation.',
      description:
        'Create a new webhook. Conversation must exist and creater has to be participant.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'The created webhook object as JSON string.',
    })
    .input(
      v.object({
        conversationId: v.pipe(v.string(), v.maxCodePoints(2048)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        userId: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(IncomingWebhookSchema),
  getWebhooksIncomingUserUserId: oc
    .route({
      method: 'GET',
      path: '/webhooks/incoming/user/{userId}',
      tags: ['Incoming Webhooks'],
      summary: 'Get all webhooks of a special user.',
      description:
        'Get all webhooks of a special user.\nOauthScopes: READ_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'Result successful',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.maxCodePoints(2048)),
        pagesize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        searchpointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(IncomingWebhookSchema)),
  postWebhooksIncomingWebhookId: oc
    .route({
      method: 'POST',
      path: '/webhooks/incoming/{webhookId}',
      tags: ['Incoming Webhooks'],
      summary: 'Post text item for conversation via webhook.',
      description: 'Post text items to conversations via slack apps.',
      successDescription: 'Message was posted to conversation',
    })
    .input(v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  deleteWebhooksIncomingWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/incoming/{webhookId}',
      tags: ['Incoming Webhooks'],
      summary: 'Delete an existing webhook',
      description:
        'Delete a new webhook. Webhook must exist\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      successDescription: 'The webhook was deleted',
    })
    .input(v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
  postWebhooksPresence: oc
    .route({
      method: 'POST',
      path: '/webhooks/presence',
      tags: ['Outgoing Webhooks'],
      summary: 'Registers Presence WebHook registration',
      description:
        'Registers a webHook that has a presence filter with the given URL and userIds. There is a maximum number of userIds allowed\nOauthScopes: READ_USER',
      successStatus: 201,
      successDescription: 'The webHook was successfully registered',
    })
    .output(WebHookSchema),
  putWebhooksPresenceId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/presence/{id}',
      tags: ['Outgoing Webhooks'],
      summary: 'Updates a Presence WebHook registration',
      description:
        'Updates a registration of a webHook that has a presence filter. The update can be performed either on the URL and/or the userIds. The new userIds, if any, will override any existing userIds.\nOauthScopes: READ_USER',
      successDescription: 'The webHook registration was successfully updated',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema),
  getWebhooksId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}',
      tags: ['Outgoing Webhooks'],
      summary: 'Gets a webHook',
      description:
        'Gets the registered webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      successDescription: 'The registered webHook with the given ID',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema),
  putWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{id}',
      tags: ['Outgoing Webhooks'],
      summary: 'Updates a WebHook registration',
      description:
        'Updates a webHook registration with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      successDescription: 'The webHook registration was successfully updated',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}',
      tags: ['Outgoing Webhooks'],
      summary: 'Removes a registered webHook',
      description:
        'Unregisters the webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      successStatus: 204,
      successDescription: 'The operation was successful',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
}
