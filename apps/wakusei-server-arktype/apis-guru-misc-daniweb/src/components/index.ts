import { type, scope } from 'arktype'

export const ApiPaginationSchema = type({
  'limit?': 'number',
  'offset?': 'number',
  'total_records?': 'number',
})

export type ApiPaginationSchema = typeof ApiPaginationSchema.infer

export const AppSchema = type({
  'about?': type({
    'description?': 'string',
    'name?': 'string',
    'website?': type({ 'thumbshot?': 'string', 'url?': 'string.url' }),
  }),
  id: 'number',
  'legal?': type({ 'privacy_url?': 'string.url', 'tos_url?': 'string.url' }),
})

export type AppSchema = typeof AppSchema.infer

export const BubbleSchema = type({ 'about?': type({ 'name?': 'string' }), id: 'number' })

export type BubbleSchema = typeof BubbleSchema.infer

export const MemberSchema = type({
  id: 'number',
  'identity?': type({
    'avatar_uri?': 'string.url',
    'badge?': 'string',
    'profile_url?': 'string.url',
    'username?': 'string',
  }),
  'location?': type({ 'free_form?': 'string' }),
  'personal?': type({
    'about_me?': 'string',
    'birthday?': 'string',
    'interests?': 'string',
    'pc_specs?': 'string',
  }),
  'signature?': type({ 'parsed?': 'string', 'raw?': 'string' }),
  'stats?': type({
    'answered_count?': 'number',
    'endorsements_count?': 'number',
    'posts_count?': 'number',
    'reputation_count?': 'number',
  }),
})

export type MemberSchema = typeof MemberSchema.infer

export const UserSchema = type({
  'business_card?': type({
    'company_name?': 'string',
    'company_size?': 'string',
    'headline?': 'string',
    'industry?': 'string',
    'interest_tags?': 'string[]',
    'job_position?': 'string',
    'summary?': 'string',
    'website?': type({ 'thumbshot_uri?': 'string.url', 'url?': 'string.url' }),
  }),
  'community_persona?': MemberSchema,
  id: 'number',
  'profile?': type({ 'first_name?': 'string', 'last_name?': 'string' }),
  'usage?': type({
    'available_status?': 'boolean',
    'joined_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_activity_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'online_status?': 'boolean',
  }),
})

export type UserSchema = typeof UserSchema.infer

export const ConversationSchema = scope({
  UserSchema: UserSchema,
  MessageSchema: {
    'author?': 'UserSchema',
    'conversation?': 'ConversationSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  ConversationSchema: {
    'first_message?': {
      'author?': 'UserSchema',
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'MessageSchema',
    'user_a?': 'UserSchema',
    'user_b?': 'UserSchema',
  },
}).export().ConversationSchema

export type ConversationSchema = typeof ConversationSchema.infer

export const MessageSchema = scope({
  UserSchema: UserSchema,
  MessageSchema: {
    'author?': 'UserSchema',
    'conversation?': 'ConversationSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  ConversationSchema: {
    'first_message?': {
      'author?': 'UserSchema',
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'MessageSchema',
    'user_a?': 'UserSchema',
    'user_b?': 'UserSchema',
  },
}).export().MessageSchema

export type MessageSchema = typeof MessageSchema.infer

export const EndpointDeleteGroupsIDMembershipsSchema = type({ 'success?': 'boolean' })

export type EndpointDeleteGroupsIDMembershipsSchema =
  typeof EndpointDeleteGroupsIDMembershipsSchema.infer

export const GroupMessageSchema = scope({
  UserSchema: UserSchema,
  GroupSchema: {
    'first_message?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'GroupMessageSchema',
    'member_count?': 'number',
    'owner?': 'UserSchema',
    'properties?': {
      'description?': 'string',
      'name?': 'string',
      'privacy?': 'string',
      'slug?': 'string',
    },
  },
  GroupMessageSchema: {
    'author?': 'UserSchema',
    'group?': 'GroupSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'moderated?': { 'deleted_status?': 'boolean' },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
}).export().GroupMessageSchema

export type GroupMessageSchema = typeof GroupMessageSchema.infer

export const GroupSchema = scope({
  UserSchema: UserSchema,
  GroupSchema: {
    'first_message?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'GroupMessageSchema',
    'member_count?': 'number',
    'owner?': 'UserSchema',
    'properties?': {
      'description?': 'string',
      'name?': 'string',
      'privacy?': 'string',
      'slug?': 'string',
    },
  },
  GroupMessageSchema: {
    'author?': 'UserSchema',
    'group?': 'GroupSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'moderated?': { 'deleted_status?': 'boolean' },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
}).export().GroupSchema

export type GroupSchema = typeof GroupSchema.infer

export const EndpointDeleteGroupsMessagesIDSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'status?': 'boolean',
})

export type EndpointDeleteGroupsMessagesIDSchema = typeof EndpointDeleteGroupsMessagesIDSchema.infer

export const EndpointDeletePositionsIDSchema = type({ 'success?': 'boolean' })

export type EndpointDeletePositionsIDSchema = typeof EndpointDeletePositionsIDSchema.infer

export const EndpointDeleteWebhooksIDSchema = type({ 'success?': 'boolean' })

export type EndpointDeleteWebhooksIDSchema = typeof EndpointDeleteWebhooksIDSchema.infer

export const EndpointGetAppsSchema = type({
  'data?': type(AppSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetAppsSchema = typeof EndpointGetAppsSchema.infer

export const EndpointGetAppsIDSchema = type({ 'data?': type(AppSchema).array() })

export type EndpointGetAppsIDSchema = typeof EndpointGetAppsIDSchema.infer

export const EndpointGetAudiencesSchema = type({
  'data?': type(BubbleSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetAudiencesSchema = typeof EndpointGetAudiencesSchema.infer

export const EndpointGetAudiencesIDSchema = type({ 'data?': type(BubbleSchema).array() })

export type EndpointGetAudiencesIDSchema = typeof EndpointGetAudiencesIDSchema.infer

export const EndpointGetAutocompletesSchema = type({
  'data?': type({
    'conversations?': 'string[]',
    'locations?': 'string[]',
    'matches?': 'string[]',
    'people?': 'string[]',
  }),
})

export type EndpointGetAutocompletesSchema = typeof EndpointGetAutocompletesSchema.infer

export const EndpointGetConversationsIDSchema = type({ 'data?': type(ConversationSchema).array() })

export type EndpointGetConversationsIDSchema = typeof EndpointGetConversationsIDSchema.infer

export const EndpointGetConversationsIDMessagesSchema = type({
  'data?': type(MessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetConversationsIDMessagesSchema =
  typeof EndpointGetConversationsIDMessagesSchema.infer

export const EndpointGetConversationsIDStatusesSchema = type({
  'data?': type(
    type({
      'archived_status?': 'boolean',
      'bubbled?': type({ 'latest_message?': MessageSchema }),
      'conversation?': ConversationSchema,
      'earliest_unseen_message?': MessageSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
})

export type EndpointGetConversationsIDStatusesSchema =
  typeof EndpointGetConversationsIDStatusesSchema.infer

export const EndpointGetConversationsStatusesSchema = type({
  'data?': type(
    type({
      'archived_status?': 'boolean',
      'bubbled?': type({ 'latest_message?': MessageSchema }),
      'conversation?': ConversationSchema,
      'earliest_unseen_message?': MessageSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetConversationsStatusesSchema =
  typeof EndpointGetConversationsStatusesSchema.infer

export const EndpointGetGroupsSchema = type({
  'data?': type(GroupSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsSchema = typeof EndpointGetGroupsSchema.infer

export const EndpointGetGroupsIDSchema = type({ 'data?': type(GroupSchema).array() })

export type EndpointGetGroupsIDSchema = typeof EndpointGetGroupsIDSchema.infer

export const EndpointGetGroupsIDMembershipsSchema = type({
  'data?': type(
    type({
      'group?': GroupSchema,
      'member?': UserSchema,
      'privileges?': type({ 'moderator?': 'boolean', 'owner?': 'boolean' }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsIDMembershipsSchema = typeof EndpointGetGroupsIDMembershipsSchema.infer

export const EndpointGetGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsIDMessagesSchema = typeof EndpointGetGroupsIDMessagesSchema.infer

export const EndpointGetGroupsIDStatusesSchema = type({
  'data?': type(
    type({
      'earliest_unseen_message?': GroupMessageSchema,
      'group?': GroupSchema,
      'membership_status?': 'boolean',
      'new_message_count?': 'number',
    }),
  ).array(),
})

export type EndpointGetGroupsIDStatusesSchema = typeof EndpointGetGroupsIDStatusesSchema.infer

export const EndpointGetGroupsMessagesIDSchema = type({ 'data?': type(GroupMessageSchema).array() })

export type EndpointGetGroupsMessagesIDSchema = typeof EndpointGetGroupsMessagesIDSchema.infer

export const GroupMessageDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'message?': GroupMessageSchema,
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
})

export type GroupMessageDataSchema = typeof GroupMessageDataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataSchema = type({
  'data?': type(GroupMessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsMessagesIDMetadataSchema =
  typeof EndpointGetGroupsMessagesIDMetadataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type EndpointGetGroupsMessagesIDMetadataCollectionsSchema =
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema.infer

export const EndpointGetGroupsStatusesSchema = type({
  'data?': type(
    type({
      'earliest_unseen_message?': GroupMessageSchema,
      'group?': GroupSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsStatusesSchema = typeof EndpointGetGroupsStatusesSchema.infer

export const EndpointGetIndustriesSchema = type({ 'data?': 'string[]' })

export type EndpointGetIndustriesSchema = typeof EndpointGetIndustriesSchema.infer

export const EndpointGetMarkdownEmoticonsSchema = type({
  'data?': type(type({ 'alt?': 'string', 'emoticon?': 'string', 'image?': 'string' })).array(),
})

export type EndpointGetMarkdownEmoticonsSchema = typeof EndpointGetMarkdownEmoticonsSchema.infer

export const EndpointGetMessagesIDSchema = type({ 'data?': type(MessageSchema).array() })

export type EndpointGetMessagesIDSchema = typeof EndpointGetMessagesIDSchema.infer

export const MessageDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'message?': MessageSchema,
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
})

export type MessageDataSchema = typeof MessageDataSchema.infer

export const EndpointGetMessagesIDMetadataSchema = type({
  'data?': type(MessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetMessagesIDMetadataSchema = typeof EndpointGetMessagesIDMetadataSchema.infer

export const EndpointGetMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type EndpointGetMessagesIDMetadataCollectionsSchema =
  typeof EndpointGetMessagesIDMetadataCollectionsSchema.infer

export const EndpointGetUsersSchema = type({
  'data?': type(UserSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetUsersSchema = typeof EndpointGetUsersSchema.infer

export const MeSchema = type({
  'business_card?': type({
    'company_name?': 'string',
    'company_size?': 'string',
    'headline?': 'string',
    'industry?': 'string',
    'interest_tags?': 'string[]',
    'job_position?': 'string',
    'summary?': 'string',
    'website?': type({ 'thumbshot_uri?': 'string.url', 'url?': 'string.url' }),
  }),
  'community_persona?': MemberSchema,
  id: 'number',
  'location?': type({
    'city?': 'string',
    'country?': 'number',
    'ip_address?': 'string',
    'latitude?': 'string',
    'longitude?': 'string',
    'region?': 'string',
  }),
  'matching?': type({
    'goals?': 'string[]',
    'interest_tags?': 'string[]',
    'location_importance?': 'string',
    'targeted_industry?': 'string',
  }),
  'profile?': type({ 'first_name?': 'string', 'introduction?': 'string', 'last_name?': 'string' }),
  'settings?': type({
    'email?': 'string',
    'email_verified?': 'boolean',
    'notifications?': 'string',
    'timezone?': 'number',
  }),
  'usage?': type({
    'available_status?': 'boolean',
    'joined_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_activity_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'online_status?': 'boolean',
  }),
})

export type MeSchema = typeof MeSchema.infer

export const EndpointGetUsers2Schema = type({ 'data?': MeSchema })

export type EndpointGetUsers2Schema = typeof EndpointGetUsers2Schema.infer

export const EndpointGetUsersIDSchema = type({ 'data?': type(UserSchema).array() })

export type EndpointGetUsersIDSchema = typeof EndpointGetUsersIDSchema.infer

export const EndpointGetUsersIDGroupsSchema = type({ 'data?': type(GroupSchema).array() })

export type EndpointGetUsersIDGroupsSchema = typeof EndpointGetUsersIDGroupsSchema.infer

export const EndpointGetUsersIDGroupsMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetUsersIDGroupsMessagesSchema =
  typeof EndpointGetUsersIDGroupsMessagesSchema.infer

export const UserDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'user?': UserSchema,
})

export type UserDataSchema = typeof UserDataSchema.infer

export const EndpointGetUsersIDMetadataSchema = type({
  'data?': type(UserDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetUsersIDMetadataSchema = typeof EndpointGetUsersIDMetadataSchema.infer

export const EndpointGetUsersIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type EndpointGetUsersIDMetadataCollectionsSchema =
  typeof EndpointGetUsersIDMetadataCollectionsSchema.infer

export const PositionSchema = type({
  'app?': AppSchema,
  'category?': 'string',
  id: 'number',
  'organization?': type({
    'industry?': 'string',
    'name?': 'string',
    'size?': 'string',
    'ticker?': 'string',
    'type?': 'string',
    'url?': 'string.url',
  }),
  'role?': type({
    'end_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'start_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'summary?': 'string',
    'title?': 'string',
  }),
  'user?': UserSchema,
})

export type PositionSchema = typeof PositionSchema.infer

export const EndpointGetUsersIDPositionsSchema = type({ 'data?': type(PositionSchema).array() })

export type EndpointGetUsersIDPositionsSchema = typeof EndpointGetUsersIDPositionsSchema.infer

export const EndpointGetUsersIDSynergiesSchema = type({
  'data?': type(
    type({
      'additional?': type({ 'metadata_count?': 'number', 'positions_count?': 'number' }),
      'conversation?': ConversationSchema,
      'match?': type({
        'algorithmic_match?': 'boolean',
        'complementary_goals?': 'string[]',
        'distance_away?': type({
          'miles?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }),
        'industry?': type({
          'complementary?': 'boolean',
          'mutual_match?': 'boolean',
          'similar?': 'boolean',
        }),
        'mutual_connections?': type({ 'count?': 'number' }),
        'recommendation_strength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
      'meet?': type({
        'payment?': type({ 'paypal?': type({ 'url?': 'string.url' }) }),
        'price_usd?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'relationship?': type({
        'existing_bubbled_conversation?': 'boolean',
        'existing_conversation?': 'boolean',
        'muted?': 'boolean',
        'skipped?': 'boolean',
      }),
    }),
  ).array(),
})

export type EndpointGetUsersIDSynergiesSchema = typeof EndpointGetUsersIDSynergiesSchema.infer

export const EndpointGetUsersNearbySchema = type({
  'data?': type(
    type({
      'distance_away?': type({
        'miles?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'user?': UserSchema,
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetUsersNearbySchema = typeof EndpointGetUsersNearbySchema.infer

export const WebhookSchema = type({
  'app?': AppSchema,
  'event?': type({ 'action?': 'string' }),
  id: 'number',
  'name?': 'string',
  'object?': type({ 'id?': 'number', 'type?': 'string' }),
  'uri?': 'string.url',
  'user?': UserSchema,
})

export type WebhookSchema = typeof WebhookSchema.infer

export const EndpointGetWebhooksSchema = type({ 'data?': type(WebhookSchema).array() })

export type EndpointGetWebhooksSchema = typeof EndpointGetWebhooksSchema.infer

export const EndpointPatchConversationsIDStatusesSchema = type({
  'data?': type({ 'archived_status?': 'boolean', 'conversation?': ConversationSchema }),
  'success?': 'boolean',
})

export type EndpointPatchConversationsIDStatusesSchema =
  typeof EndpointPatchConversationsIDStatusesSchema.infer

export const EndpointPatchGroupsIDSchema = type({ 'data?': GroupSchema, 'success?': 'boolean' })

export type EndpointPatchGroupsIDSchema = typeof EndpointPatchGroupsIDSchema.infer

export const EndpointPatchGroupsIDMembershipsSchema = type({
  'data?': type(
    type({
      'group?': GroupSchema,
      'member?': UserSchema,
      'privileges?': type({ 'moderator?': 'boolean' }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
  'success?': 'boolean',
})

export type EndpointPatchGroupsIDMembershipsSchema =
  typeof EndpointPatchGroupsIDMembershipsSchema.infer

export const EndpointPatchPositionsIDSchema = type({
  'data?': PositionSchema,
  'success?': 'boolean',
})

export type EndpointPatchPositionsIDSchema = typeof EndpointPatchPositionsIDSchema.infer

export const EndpointPatchUsersSchema = type({ 'data?': MeSchema, 'success?': 'boolean' })

export type EndpointPatchUsersSchema = typeof EndpointPatchUsersSchema.infer

export const EndpointPatchUsersIDSynergiesSchema = type({
  'data?': type({ 'relationship?': type({ 'muted?': 'boolean', 'skipped?': 'boolean' }) }),
  'success?': 'boolean',
})

export type EndpointPatchUsersIDSynergiesSchema = typeof EndpointPatchUsersIDSynergiesSchema.infer

export const EndpointPostAudiencesIDMembershipsSchema = type({
  'data?': type({ 'audience?': type({ 'id?': 'number' }), 'member?': UserSchema }),
  'success?': 'boolean',
})

export type EndpointPostAudiencesIDMembershipsSchema =
  typeof EndpointPostAudiencesIDMembershipsSchema.infer

export const EndpointPostConversationsIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
})

export type EndpointPostConversationsIDMessagesSchema =
  typeof EndpointPostConversationsIDMessagesSchema.infer

export const EndpointPostConversationsIDSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'conversation_count?': 'number',
      'conversation_id?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': MessageSchema,
      'last_message?': MessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostConversationsIDSchedulesSchema =
  typeof EndpointPostConversationsIDSchedulesSchema.infer

export const EndpointPostConversationsIDSearchesSchema = type({
  'data?': type(
    type({
      'message?': MessageSchema,
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostConversationsIDSearchesSchema =
  typeof EndpointPostConversationsIDSearchesSchema.infer

export const EndpointPostConversationsSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'conversation_count?': 'number',
      'conversation_id?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': MessageSchema,
      'last_message?': MessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostConversationsSchedulesSchema =
  typeof EndpointPostConversationsSchedulesSchema.infer

export const EndpointPostConversationsSearchesSchema = type({
  'data?': type(
    type({
      'message?': MessageSchema,
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostConversationsSearchesSchema =
  typeof EndpointPostConversationsSearchesSchema.infer

export const EndpointPostGroupsSchema = type({ 'data?': GroupSchema, 'success?': 'boolean' })

export type EndpointPostGroupsSchema = typeof EndpointPostGroupsSchema.infer

export const EndpointPostGroupsIDMembershipsSchema = type({
  'data?': type({ 'group?': GroupSchema, 'member?': UserSchema }),
  'success?': 'boolean',
})

export type EndpointPostGroupsIDMembershipsSchema =
  typeof EndpointPostGroupsIDMembershipsSchema.infer

export const EndpointPostGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'success?': 'boolean',
})

export type EndpointPostGroupsIDMessagesSchema = typeof EndpointPostGroupsIDMessagesSchema.infer

export const EndpointPostGroupsIDSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': GroupMessageSchema,
      'group_count?': 'number',
      'group_id?': 'number',
      'last_message?': GroupMessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostGroupsIDSchedulesSchema = typeof EndpointPostGroupsIDSchedulesSchema.infer

export const EndpointPostGroupsMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostGroupsMessagesIDMetadataSchema =
  typeof EndpointPostGroupsMessagesIDMetadataSchema.infer

export const EndpointPostGroupsMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': GroupMessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostGroupsMessagesMetadataFiltersSchema =
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema.infer

export const EndpointPostGroupsSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': GroupMessageSchema,
      'group_count?': 'number',
      'group_id?': 'number',
      'last_message?': GroupMessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostGroupsSchedulesSchema = typeof EndpointPostGroupsSchedulesSchema.infer

export const EndpointPostMarkdownSchema = type({
  'data?': type({ 'parsed?': 'string', 'raw?': 'string' }),
})

export type EndpointPostMarkdownSchema = typeof EndpointPostMarkdownSchema.infer

export const EndpointPostMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostMessagesIDMetadataSchema = typeof EndpointPostMessagesIDMetadataSchema.infer

export const EndpointPostMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': MessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostMessagesMetadataFiltersSchema =
  typeof EndpointPostMessagesMetadataFiltersSchema.infer

export const EndpointPostPositionsSchema = type({ 'data?': PositionSchema, 'success?': 'boolean' })

export type EndpointPostPositionsSchema = typeof EndpointPostPositionsSchema.infer

export const EndpointPostUsersIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
})

export type EndpointPostUsersIDMessagesSchema = typeof EndpointPostUsersIDMessagesSchema.infer

export const EndpointPostUsersIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostUsersIDMetadataSchema = typeof EndpointPostUsersIDMetadataSchema.infer

export const EndpointPostUsersInvitesSchema = type({
  'data?': type({
    'discovered?': type({ 'users?': type(UserSchema).array() }),
    'emailed?': type({ 'emails?': 'string[]' }),
    'existing?': type({ 'conversations?': type(UserSchema).array() }),
    'invalid?': type({ 'emails?': 'string[]' }),
  }),
  'success?': 'boolean',
})

export type EndpointPostUsersInvitesSchema = typeof EndpointPostUsersInvitesSchema.infer

export const EndpointPostUsersMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'user?': UserSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostUsersMetadataFiltersSchema =
  typeof EndpointPostUsersMetadataFiltersSchema.infer

export const EndpointPostUsersSearchesSchema = type({
  'data?': type(
    type({
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'user?': UserSchema,
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostUsersSearchesSchema = typeof EndpointPostUsersSearchesSchema.infer

export const EndpointPostWebhooksSchema = type({ 'data?': WebhookSchema, 'success?': 'boolean' })

export type EndpointPostWebhooksSchema = typeof EndpointPostWebhooksSchema.infer
