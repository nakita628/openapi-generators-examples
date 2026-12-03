import { Schema } from 'effect'

export const ApiPaginationSchema = Schema.Struct({
  limit: Schema.optionalKey(Schema.Number),
  offset: Schema.optionalKey(Schema.Number),
  total_records: Schema.optionalKey(Schema.Number),
})

export type ApiPaginationSchema = Schema.Schema.Type<typeof ApiPaginationSchema>

export const AppSchema = Schema.Struct({
  about: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  id: Schema.Number,
  legal: Schema.optionalKey(
    Schema.Struct({
      privacy_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      tos_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export type AppSchema = Schema.Schema.Type<typeof AppSchema>

export const BubbleSchema = Schema.Struct({
  about: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  id: Schema.Number,
})

export type BubbleSchema = Schema.Schema.Type<typeof BubbleSchema>

export const MemberSchema = Schema.Struct({
  id: Schema.Number,
  identity: Schema.optionalKey(
    Schema.Struct({
      avatar_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      badge: Schema.optionalKey(Schema.String),
      profile_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  location: Schema.optionalKey(Schema.Struct({ free_form: Schema.optionalKey(Schema.String) })),
  personal: Schema.optionalKey(
    Schema.Struct({
      about_me: Schema.optionalKey(Schema.String),
      birthday: Schema.optionalKey(Schema.String),
      interests: Schema.optionalKey(Schema.String),
      pc_specs: Schema.optionalKey(Schema.String),
    }),
  ),
  signature: Schema.optionalKey(
    Schema.Struct({
      parsed: Schema.optionalKey(Schema.String),
      raw: Schema.optionalKey(Schema.String),
    }),
  ),
  stats: Schema.optionalKey(
    Schema.Struct({
      answered_count: Schema.optionalKey(Schema.Number),
      endorsements_count: Schema.optionalKey(Schema.Number),
      posts_count: Schema.optionalKey(Schema.Number),
      reputation_count: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type MemberSchema = Schema.Schema.Type<typeof MemberSchema>

export const UserSchema = Schema.Struct({
  business_card: Schema.optionalKey(
    Schema.Struct({
      company_name: Schema.optionalKey(Schema.String),
      company_size: Schema.optionalKey(Schema.String),
      headline: Schema.optionalKey(Schema.String),
      industry: Schema.optionalKey(Schema.String),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      job_position: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  community_persona: Schema.optionalKey(MemberSchema),
  id: Schema.Number,
  profile: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Struct({
      available_status: Schema.optionalKey(Schema.Boolean),
      joined_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_activity_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      online_status: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

type ConversationType = {
  first_message?: { author?: Schema.Schema.Type<typeof UserSchema>; timestamp?: string }
  id: number
  latest_message?: Schema.Schema.Type<typeof MessageSchema>
  user_a?: Schema.Schema.Type<typeof UserSchema>
  user_b?: Schema.Schema.Type<typeof UserSchema>
}

export const ConversationSchema: Schema.Codec<ConversationType, unknown> = Schema.Struct({
  first_message: Schema.optionalKey(
    Schema.Struct({
      author: Schema.optionalKey(UserSchema),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.Number,
  latest_message: Schema.optionalKey(Schema.suspend(() => MessageSchema)),
  user_a: Schema.optionalKey(UserSchema),
  user_b: Schema.optionalKey(UserSchema),
})

export type ConversationSchema = Schema.Schema.Type<typeof ConversationSchema>

type MessageType = {
  author?: Schema.Schema.Type<typeof UserSchema>
  conversation?: Schema.Schema.Type<typeof ConversationSchema>
  id: number
  last_seen?: { timestamp?: string; user?: Schema.Schema.Type<typeof UserSchema> }
  text?: { parsed?: string }
  timestamp?: string
}

export const MessageSchema: Schema.Codec<MessageType, unknown> = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  conversation: Schema.optionalKey(Schema.suspend(() => ConversationSchema)),
  id: Schema.Number,
  last_seen: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user: Schema.optionalKey(UserSchema),
    }),
  ),
  text: Schema.optionalKey(Schema.Struct({ parsed: Schema.optionalKey(Schema.String) })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteGroupsIDMembershipsSchema = Schema.Schema.Type<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

type GroupMessageType = {
  author?: Schema.Schema.Type<typeof UserSchema>
  group?: Schema.Schema.Type<typeof GroupSchema>
  id: number
  last_seen?: { timestamp?: string; user?: Schema.Schema.Type<typeof UserSchema> }
  moderated?: { deleted_status?: boolean }
  text?: { parsed?: string }
  timestamp?: string
}

export const GroupMessageSchema: Schema.Codec<GroupMessageType, unknown> = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  group: Schema.optionalKey(Schema.suspend(() => GroupSchema)),
  id: Schema.Number,
  last_seen: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user: Schema.optionalKey(UserSchema),
    }),
  ),
  moderated: Schema.optionalKey(
    Schema.Struct({ deleted_status: Schema.optionalKey(Schema.Boolean) }),
  ),
  text: Schema.optionalKey(Schema.Struct({ parsed: Schema.optionalKey(Schema.String) })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GroupMessageSchema = Schema.Schema.Type<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string }
  id: number
  latest_message?: Schema.Schema.Type<typeof GroupMessageSchema>
  member_count?: number
  owner?: Schema.Schema.Type<typeof UserSchema>
  properties?: { description?: string; name?: string; privacy?: string; slug?: string }
}

export const GroupSchema: Schema.Codec<GroupType, unknown> = Schema.Struct({
  first_message: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.Number,
  latest_message: Schema.optionalKey(Schema.suspend(() => GroupMessageSchema)),
  member_count: Schema.optionalKey(Schema.Number),
  owner: Schema.optionalKey(UserSchema),
  properties: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type GroupSchema = Schema.Schema.Type<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  status: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteGroupsMessagesIDSchema = Schema.Schema.Type<
  typeof EndpointDeleteGroupsMessagesIDSchema
>

export const EndpointDeletePositionsIDSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeletePositionsIDSchema = Schema.Schema.Type<
  typeof EndpointDeletePositionsIDSchema
>

export const EndpointDeleteWebhooksIDSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteWebhooksIDSchema = Schema.Schema.Type<
  typeof EndpointDeleteWebhooksIDSchema
>

export const EndpointGetAppsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AppSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetAppsSchema = Schema.Schema.Type<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AppSchema)),
})

export type EndpointGetAppsIDSchema = Schema.Schema.Type<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BubbleSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetAudiencesSchema = Schema.Schema.Type<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BubbleSchema)),
})

export type EndpointGetAudiencesIDSchema = Schema.Schema.Type<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      conversations: Schema.optionalKey(Schema.Array(Schema.String)),
      locations: Schema.optionalKey(Schema.Array(Schema.String)),
      matches: Schema.optionalKey(Schema.Array(Schema.String)),
      people: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export type EndpointGetAutocompletesSchema = Schema.Schema.Type<
  typeof EndpointGetAutocompletesSchema
>

export const EndpointGetConversationsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ConversationSchema)),
})

export type EndpointGetConversationsIDSchema = Schema.Schema.Type<
  typeof EndpointGetConversationsIDSchema
>

export const EndpointGetConversationsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetConversationsIDMessagesSchema = Schema.Schema.Type<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived_status: Schema.optionalKey(Schema.Boolean),
        bubbled: Schema.optionalKey(
          Schema.Struct({ latest_message: Schema.optionalKey(MessageSchema) }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        earliest_unseen_message: Schema.optionalKey(MessageSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type EndpointGetConversationsIDStatusesSchema = Schema.Schema.Type<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived_status: Schema.optionalKey(Schema.Boolean),
        bubbled: Schema.optionalKey(
          Schema.Struct({ latest_message: Schema.optionalKey(MessageSchema) }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        earliest_unseen_message: Schema.optionalKey(MessageSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetConversationsStatusesSchema = Schema.Schema.Type<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsSchema = Schema.Schema.Type<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
})

export type EndpointGetGroupsIDSchema = Schema.Schema.Type<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group: Schema.optionalKey(GroupSchema),
        member: Schema.optionalKey(UserSchema),
        privileges: Schema.optionalKey(
          Schema.Struct({
            moderator: Schema.optionalKey(Schema.Boolean),
            owner: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsIDMembershipsSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsIDMembershipsSchema
>

export const EndpointGetGroupsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsIDMessagesSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsIDMessagesSchema
>

export const EndpointGetGroupsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        earliest_unseen_message: Schema.optionalKey(GroupMessageSchema),
        group: Schema.optionalKey(GroupSchema),
        membership_status: Schema.optionalKey(Schema.Boolean),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type EndpointGetGroupsIDStatusesSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsIDStatusesSchema
>

export const EndpointGetGroupsMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
})

export type EndpointGetGroupsMessagesIDSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDSchema
>

export const GroupMessageDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  message: Schema.optionalKey(GroupMessageSchema),
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export type GroupMessageDataSchema = Schema.Schema.Type<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsMessagesIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetGroupsMessagesIDMetadataCollectionsSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        earliest_unseen_message: Schema.optionalKey(GroupMessageSchema),
        group: Schema.optionalKey(GroupSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsStatusesSchema = Schema.Schema.Type<
  typeof EndpointGetGroupsStatusesSchema
>

export const EndpointGetIndustriesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EndpointGetIndustriesSchema = Schema.Schema.Type<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.String),
        emoticon: Schema.optionalKey(Schema.String),
        image: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type EndpointGetMarkdownEmoticonsSchema = Schema.Schema.Type<
  typeof EndpointGetMarkdownEmoticonsSchema
>

export const EndpointGetMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageSchema)),
})

export type EndpointGetMessagesIDSchema = Schema.Schema.Type<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  message: Schema.optionalKey(MessageSchema),
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export type MessageDataSchema = Schema.Schema.Type<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetMessagesIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointGetMessagesIDMetadataSchema
>

export const EndpointGetMessagesIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetMessagesIDMetadataCollectionsSchema = Schema.Schema.Type<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersSchema = Schema.Schema.Type<typeof EndpointGetUsersSchema>

export const MeSchema = Schema.Struct({
  business_card: Schema.optionalKey(
    Schema.Struct({
      company_name: Schema.optionalKey(Schema.String),
      company_size: Schema.optionalKey(Schema.String),
      headline: Schema.optionalKey(Schema.String),
      industry: Schema.optionalKey(Schema.String),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      job_position: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  community_persona: Schema.optionalKey(MemberSchema),
  id: Schema.Number,
  location: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.Number),
      ip_address: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(Schema.String),
      longitude: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
    }),
  ),
  matching: Schema.optionalKey(
    Schema.Struct({
      goals: Schema.optionalKey(Schema.Array(Schema.String)),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      location_importance: Schema.optionalKey(Schema.String),
      targeted_industry: Schema.optionalKey(Schema.String),
    }),
  ),
  profile: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String),
      introduction: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      email_verified: Schema.optionalKey(Schema.Boolean),
      notifications: Schema.optionalKey(Schema.String),
      timezone: Schema.optionalKey(Schema.Number),
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Struct({
      available_status: Schema.optionalKey(Schema.Boolean),
      joined_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_activity_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      online_status: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type MeSchema = Schema.Schema.Type<typeof MeSchema>

export const EndpointGetUsers2Schema = Schema.Struct({ data: Schema.optionalKey(MeSchema) })

export type EndpointGetUsers2Schema = Schema.Schema.Type<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type EndpointGetUsersIDSchema = Schema.Schema.Type<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
})

export type EndpointGetUsersIDGroupsSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDGroupsSchema
>

export const EndpointGetUsersIDGroupsMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersIDGroupsMessagesSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  user: Schema.optionalKey(UserSchema),
})

export type UserDataSchema = Schema.Schema.Type<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDMetadataSchema
>

export const EndpointGetUsersIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetUsersIDMetadataCollectionsSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  category: Schema.optionalKey(Schema.String),
  id: Schema.Number,
  organization: Schema.optionalKey(
    Schema.Struct({
      industry: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      size: Schema.optionalKey(Schema.String),
      ticker: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      summary: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  user: Schema.optionalKey(UserSchema),
})

export type PositionSchema = Schema.Schema.Type<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PositionSchema)),
})

export type EndpointGetUsersIDPositionsSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDPositionsSchema
>

export const EndpointGetUsersIDSynergiesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        additional: Schema.optionalKey(
          Schema.Struct({
            metadata_count: Schema.optionalKey(Schema.Number),
            positions_count: Schema.optionalKey(Schema.Number),
          }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        match: Schema.optionalKey(
          Schema.Struct({
            algorithmic_match: Schema.optionalKey(Schema.Boolean),
            complementary_goals: Schema.optionalKey(Schema.Array(Schema.String)),
            distance_away: Schema.optionalKey(
              Schema.Struct({
                miles: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
              }),
            ),
            industry: Schema.optionalKey(
              Schema.Struct({
                complementary: Schema.optionalKey(Schema.Boolean),
                mutual_match: Schema.optionalKey(Schema.Boolean),
                similar: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            mutual_connections: Schema.optionalKey(
              Schema.Struct({ count: Schema.optionalKey(Schema.Number) }),
            ),
            recommendation_strength: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        meet: Schema.optionalKey(
          Schema.Struct({
            payment: Schema.optionalKey(
              Schema.Struct({
                paypal: Schema.optionalKey(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                  }),
                ),
              }),
            ),
            price_usd: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        relationship: Schema.optionalKey(
          Schema.Struct({
            existing_bubbled_conversation: Schema.optionalKey(Schema.Boolean),
            existing_conversation: Schema.optionalKey(Schema.Boolean),
            muted: Schema.optionalKey(Schema.Boolean),
            skipped: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      }),
    ),
  ),
})

export type EndpointGetUsersIDSynergiesSchema = Schema.Schema.Type<
  typeof EndpointGetUsersIDSynergiesSchema
>

export const EndpointGetUsersNearbySchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        distance_away: Schema.optionalKey(
          Schema.Struct({
            miles: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersNearbySchema = Schema.Schema.Type<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  event: Schema.optionalKey(Schema.Struct({ action: Schema.optionalKey(Schema.String) })),
  id: Schema.Number,
  name: Schema.optionalKey(Schema.String),
  object: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  uri: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  user: Schema.optionalKey(UserSchema),
})

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookSchema)),
})

export type EndpointGetWebhooksSchema = Schema.Schema.Type<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      archived_status: Schema.optionalKey(Schema.Boolean),
      conversation: Schema.optionalKey(ConversationSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchConversationsIDStatusesSchema = Schema.Schema.Type<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = Schema.Struct({
  data: Schema.optionalKey(GroupSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchGroupsIDSchema = Schema.Schema.Type<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group: Schema.optionalKey(GroupSchema),
        member: Schema.optionalKey(UserSchema),
        privileges: Schema.optionalKey(
          Schema.Struct({ moderator: Schema.optionalKey(Schema.Boolean) }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchGroupsIDMembershipsSchema = Schema.Schema.Type<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = Schema.Struct({
  data: Schema.optionalKey(PositionSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchPositionsIDSchema = Schema.Schema.Type<
  typeof EndpointPatchPositionsIDSchema
>

export const EndpointPatchUsersSchema = Schema.Struct({
  data: Schema.optionalKey(MeSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchUsersSchema = Schema.Schema.Type<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      relationship: Schema.optionalKey(
        Schema.Struct({
          muted: Schema.optionalKey(Schema.Boolean),
          skipped: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchUsersIDSynergiesSchema = Schema.Schema.Type<
  typeof EndpointPatchUsersIDSynergiesSchema
>

export const EndpointPostAudiencesIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      audience: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.Number) })),
      member: Schema.optionalKey(UserSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostAudiencesIDMembershipsSchema = Schema.Schema.Type<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostConversationsIDMessagesSchema = Schema.Schema.Type<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        conversation_count: Schema.optionalKey(Schema.Number),
        conversation_id: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(MessageSchema),
        last_message: Schema.optionalKey(MessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsIDSchedulesSchema = Schema.Schema.Type<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(MessageSchema),
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsIDSearchesSchema = Schema.Schema.Type<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        conversation_count: Schema.optionalKey(Schema.Number),
        conversation_id: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(MessageSchema),
        last_message: Schema.optionalKey(MessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsSchedulesSchema = Schema.Schema.Type<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(MessageSchema),
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsSearchesSchema = Schema.Schema.Type<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(GroupSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsSchema = Schema.Schema.Type<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      group: Schema.optionalKey(GroupSchema),
      member: Schema.optionalKey(UserSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsIDMembershipsSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsIDMembershipsSchema
>

export const EndpointPostGroupsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsIDMessagesSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsIDMessagesSchema
>

export const EndpointPostGroupsIDSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(GroupMessageSchema),
        group_count: Schema.optionalKey(Schema.Number),
        group_id: Schema.optionalKey(Schema.Number),
        last_message: Schema.optionalKey(GroupMessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsIDSchedulesSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsIDSchedulesSchema
>

export const EndpointPostGroupsMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsMessagesIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        message: Schema.optionalKey(GroupMessageSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsMessagesMetadataFiltersSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(GroupMessageSchema),
        group_count: Schema.optionalKey(Schema.Number),
        group_id: Schema.optionalKey(Schema.Number),
        last_message: Schema.optionalKey(GroupMessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsSchedulesSchema = Schema.Schema.Type<
  typeof EndpointPostGroupsSchedulesSchema
>

export const EndpointPostMarkdownSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      parsed: Schema.optionalKey(Schema.String),
      raw: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type EndpointPostMarkdownSchema = Schema.Schema.Type<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostMessagesIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointPostMessagesIDMetadataSchema
>

export const EndpointPostMessagesMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        message: Schema.optionalKey(MessageSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostMessagesMetadataFiltersSchema = Schema.Schema.Type<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = Schema.Struct({
  data: Schema.optionalKey(PositionSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostPositionsSchema = Schema.Schema.Type<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersIDMessagesSchema = Schema.Schema.Type<
  typeof EndpointPostUsersIDMessagesSchema
>

export const EndpointPostUsersIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersIDMetadataSchema = Schema.Schema.Type<
  typeof EndpointPostUsersIDMetadataSchema
>

export const EndpointPostUsersInvitesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      discovered: Schema.optionalKey(
        Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
      emailed: Schema.optionalKey(
        Schema.Struct({ emails: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      existing: Schema.optionalKey(
        Schema.Struct({ conversations: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
      invalid: Schema.optionalKey(
        Schema.Struct({ emails: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersInvitesSchema = Schema.Schema.Type<
  typeof EndpointPostUsersInvitesSchema
>

export const EndpointPostUsersMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostUsersMetadataFiltersSchema = Schema.Schema.Type<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostUsersSearchesSchema = Schema.Schema.Type<
  typeof EndpointPostUsersSearchesSchema
>

export const EndpointPostWebhooksSchema = Schema.Struct({
  data: Schema.optionalKey(WebhookSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostWebhooksSchema = Schema.Schema.Type<typeof EndpointPostWebhooksSchema>
