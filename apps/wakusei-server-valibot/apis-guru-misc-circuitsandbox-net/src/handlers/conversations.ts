import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantsListSchema,
  ConversationSchema,
  ConversationSearchResultSchema,
  ConversationsPageSchema,
  LabelSchema,
  PinnedTopicSchema,
} from '../components'

export const getConversations = os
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
  .output(v.array(ConversationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsByIds = os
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
  .output(v.array(ConversationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsCommunity = os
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
  .output(v.array(ConversationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCommunity = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsCommunityConvId = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCommunityConvIdJoin = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsCommunityConvIdParticipants = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsCommunityConvIdParticipants = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationdetails = os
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
  .output(v.array(ConversationDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsDirect = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsDirect = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsFavorite = os
  .route({
    method: 'GET',
    path: '/conversations/favorite',
    tags: ['Conversations'],
    summary: 'Gets favorite conversations',
    description:
      'Gets the conversationIds which are marked as favorites.\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'A list of marked conversations or an empty response.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsGroup = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsGroupConvId = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsGroupConvIdParticipants = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsGroupConvIdParticipants = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsLabelLabelId = os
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
  .output(ConversationsPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsMessagesFlag = os
  .route({
    method: 'GET',
    path: '/conversations/messages/flag',
    tags: ['Conversations'],
    summary: 'Gets a list of the flagged messages',
    description:
      'Gets a list of all the messages the authenticated user has flagged. This endpoint should be used carefully in case where the authenticated user has a lot of flagged messages.\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Gets the list of flagged items',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsMessagesItemId = os
  .route({
    method: 'GET',
    path: '/conversations/messages/{itemId}',
    tags: ['Conversations'],
    summary: 'Returns a text item',
    description: 'Returns a text item for a given item id\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'The item was successful returned',
  })
  .input(v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(ConversationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsModerateConvId = os
  .route({
    method: 'POST',
    path: '/conversations/moderate/{convId}',
    tags: ['Conversations'],
    summary: 'Set conversation moderated',
    description:
      'Set a conversation in moderatd mode. Moderators can be added and removed\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
    successDescription: 'The conversation is in moderated mode',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsResolveinvitetoken = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsSearch = os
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
  .output(ConversationSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsUnmoderateConvId = os
  .route({
    method: 'POST',
    path: '/conversations/unmoderate/{convId}',
    tags: ['Conversations'],
    summary: 'Set conversation unmoderated',
    description:
      'Set a conversation to unmoderatd mode\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
    successDescription: 'The conversation is in unmoderated mode',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvId = os
  .route({
    method: 'GET',
    path: '/conversations/{convId}',
    tags: ['Conversations'],
    summary: 'Gets a conversation',
    description: 'Gets a conversation based on the given ID.\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'Gets the conversation object',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdArchive = os
  .route({
    method: 'POST',
    path: '/conversations/{convId}/archive',
    tags: ['Conversations'],
    summary: 'Archives conversation',
    description: 'Archives a conversation by muting it\nOauthScopes: WRITE_CONVERSATIONS',
    successDescription: 'The conversation was successfully archived',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdArchive = os
  .route({
    method: 'DELETE',
    path: '/conversations/{convId}/archive',
    tags: ['Conversations'],
    summary: 'Unmute conversation',
    description:
      'The conversation will no longer be archived but active again\nOauthScopes: WRITE_CONVERSATIONS',
    successDescription: 'The conversation was successfully unmarked',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvIdConversationdetails = os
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
  .output(ConversationDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdFavorite = os
  .route({
    method: 'POST',
    path: '/conversations/{convId}/favorite',
    tags: ['Conversations'],
    summary: 'Adds a conversation to the favorites',
    description:
      'Adds a conversation to the favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
    successDescription: 'The conversation was successfully marked',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdFavorite = os
  .route({
    method: 'DELETE',
    path: '/conversations/{convId}/favorite',
    tags: ['Conversations'],
    summary: 'Removes a conversation from favorites',
    description:
      'Removes a conversation from favorites. Favorites can be displayed in a separate side tab inside of the Circuit client to have a better overview of important conversations.\nOauthScopes: WRITE_CONVERSATIONS',
    successDescription: 'The conversation was successfully unmarked',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvIdItems = os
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
  .output(v.array(ConversationItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdLabel = os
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
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdLabelLabelId = os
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
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdMessages = os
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
  .output(ConversationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvIdMessagesFlag = os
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
  .output(v.array(ConversationItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdMessagesItemId = os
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
  .output(ConversationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConvIdMessagesItemId = os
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
  .output(ConversationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdMessagesItemId = os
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
  .output(ConversationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdMessagesItemIdFlag = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdMessagesItemIdFlag = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdMessagesItemIdLike = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdMessagesItemIdLike = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdModerators = os
  .route({
    method: 'POST',
    path: '/conversations/{convId}/moderators',
    tags: ['Conversations'],
    summary: 'Add moderators',
    description:
      'Adds a list of moderators to a conversation\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
    successDescription: 'The moderators were successfully added',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdModerators = os
  .route({
    method: 'DELETE',
    path: '/conversations/{convId}/moderators',
    tags: ['Conversations'],
    summary: 'Remove moderators',
    description:
      'Removes a list of moderators from a conversation\nOauthScopes: WRITE_CONVERSATIONS, MODERATE_CONVERSATIONS',
    successDescription: 'The moderators were successfully removed',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvIdParticipants = os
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
  .output(v.array(ConversationParticipantsListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConvIdPins = os
  .route({
    method: 'GET',
    path: '/conversations/{convId}/pins',
    tags: ['Conversations'],
    summary: 'Returns pinned topics of a conversation',
    description: 'Returns pinned topics of a conversation\nOauthScopes: READ_CONVERSATIONS',
    successDescription: 'The pinned topics',
  })
  .input(v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(v.array(PinnedTopicSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConvIdPinsItemId = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConvIdPinsItemId = os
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
