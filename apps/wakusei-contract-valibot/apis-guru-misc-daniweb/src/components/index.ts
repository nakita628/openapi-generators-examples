import * as v from 'valibot'

export const ApiPaginationSchema = v.partial(
  v.object({ limit: v.number(), offset: v.number(), total_records: v.number() }),
)

export type ApiPaginationSchema = v.InferOutput<typeof ApiPaginationSchema>

export const AppSchema = v.object({
  about: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        name: v.string(),
        website: v.partial(v.object({ thumbshot: v.string(), url: v.pipe(v.string(), v.url()) })),
      }),
    ),
  ),
  id: v.number(),
  legal: v.optional(
    v.partial(
      v.object({ privacy_url: v.pipe(v.string(), v.url()), tos_url: v.pipe(v.string(), v.url()) }),
    ),
  ),
})

export type AppSchema = v.InferOutput<typeof AppSchema>

export const BubbleSchema = v.object({
  about: v.optional(v.partial(v.object({ name: v.string() }))),
  id: v.number(),
})

export type BubbleSchema = v.InferOutput<typeof BubbleSchema>

export const MemberSchema = v.object({
  id: v.number(),
  identity: v.optional(
    v.partial(
      v.object({
        avatar_uri: v.pipe(v.string(), v.url()),
        badge: v.string(),
        profile_url: v.pipe(v.string(), v.url()),
        username: v.string(),
      }),
    ),
  ),
  location: v.optional(v.partial(v.object({ free_form: v.string() }))),
  personal: v.optional(
    v.partial(
      v.object({
        about_me: v.string(),
        birthday: v.string(),
        interests: v.string(),
        pc_specs: v.string(),
      }),
    ),
  ),
  signature: v.optional(v.partial(v.object({ parsed: v.string(), raw: v.string() }))),
  stats: v.optional(
    v.partial(
      v.object({
        answered_count: v.number(),
        endorsements_count: v.number(),
        posts_count: v.number(),
        reputation_count: v.number(),
      }),
    ),
  ),
})

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const UserSchema = v.object({
  business_card: v.optional(
    v.partial(
      v.object({
        company_name: v.string(),
        company_size: v.string(),
        headline: v.string(),
        industry: v.string(),
        interest_tags: v.array(v.string()),
        job_position: v.string(),
        summary: v.string(),
        website: v.partial(
          v.object({
            thumbshot_uri: v.pipe(v.string(), v.url()),
            url: v.pipe(v.string(), v.url()),
          }),
        ),
      }),
    ),
  ),
  community_persona: v.optional(MemberSchema),
  id: v.number(),
  profile: v.optional(v.partial(v.object({ first_name: v.string(), last_name: v.string() }))),
  usage: v.optional(
    v.partial(
      v.object({
        available_status: v.boolean(),
        joined_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        last_activity_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        online_status: v.boolean(),
      }),
    ),
  ),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

type ConversationType = {
  first_message?:
    | { author?: v.InferOutput<typeof UserSchema> | undefined; timestamp?: string | undefined }
    | undefined
  id: number
  latest_message?: v.InferOutput<typeof MessageSchema> | undefined
  user_a?: v.InferOutput<typeof UserSchema> | undefined
  user_b?: v.InferOutput<typeof UserSchema> | undefined
}

export const ConversationSchema: v.GenericSchema<ConversationType> = v.object({
  first_message: v.optional(
    v.partial(
      v.object({
        author: UserSchema,
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  id: v.number(),
  latest_message: v.optional(v.lazy(() => MessageSchema)),
  user_a: v.optional(UserSchema),
  user_b: v.optional(UserSchema),
})

export type ConversationSchema = v.InferOutput<typeof ConversationSchema>

type MessageType = {
  author?: v.InferOutput<typeof UserSchema> | undefined
  conversation?: v.InferOutput<typeof ConversationSchema> | undefined
  id: number
  last_seen?:
    | { timestamp?: string | undefined; user?: v.InferOutput<typeof UserSchema> | undefined }
    | undefined
  text?: { parsed?: string | undefined } | undefined
  timestamp?: string | undefined
}

export const MessageSchema: v.GenericSchema<MessageType> = v.object({
  author: v.optional(UserSchema),
  conversation: v.optional(v.lazy(() => ConversationSchema)),
  id: v.number(),
  last_seen: v.optional(
    v.partial(
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user: UserSchema,
      }),
    ),
  ),
  text: v.optional(v.partial(v.object({ parsed: v.string() }))),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = v.partial(v.object({ success: v.boolean() }))

export type EndpointDeleteGroupsIDMembershipsSchema = v.InferOutput<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

type GroupMessageType = {
  author?: v.InferOutput<typeof UserSchema> | undefined
  group?: v.InferOutput<typeof GroupSchema> | undefined
  id: number
  last_seen?:
    | { timestamp?: string | undefined; user?: v.InferOutput<typeof UserSchema> | undefined }
    | undefined
  moderated?: { deleted_status?: boolean | undefined } | undefined
  text?: { parsed?: string | undefined } | undefined
  timestamp?: string | undefined
}

export const GroupMessageSchema: v.GenericSchema<GroupMessageType> = v.object({
  author: v.optional(UserSchema),
  group: v.optional(v.lazy(() => GroupSchema)),
  id: v.number(),
  last_seen: v.optional(
    v.partial(
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user: UserSchema,
      }),
    ),
  ),
  moderated: v.optional(v.partial(v.object({ deleted_status: v.boolean() }))),
  text: v.optional(v.partial(v.object({ parsed: v.string() }))),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GroupMessageSchema = v.InferOutput<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string | undefined } | undefined
  id: number
  latest_message?: v.InferOutput<typeof GroupMessageSchema> | undefined
  member_count?: number | undefined
  owner?: v.InferOutput<typeof UserSchema> | undefined
  properties?:
    | {
        description?: string | undefined
        name?: string | undefined
        privacy?: string | undefined
        slug?: string | undefined
      }
    | undefined
}

export const GroupSchema: v.GenericSchema<GroupType> = v.object({
  first_message: v.optional(
    v.partial(
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  id: v.number(),
  latest_message: v.optional(v.lazy(() => GroupMessageSchema)),
  member_count: v.optional(v.number()),
  owner: v.optional(UserSchema),
  properties: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        name: v.string(),
        privacy: v.string(),
        slug: v.string(),
      }),
    ),
  ),
})

export type GroupSchema = v.InferOutput<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = v.partial(
  v.object({ data: v.array(GroupMessageSchema), status: v.boolean() }),
)

export type EndpointDeleteGroupsMessagesIDSchema = v.InferOutput<
  typeof EndpointDeleteGroupsMessagesIDSchema
>

export const EndpointDeletePositionsIDSchema = v.partial(v.object({ success: v.boolean() }))

export type EndpointDeletePositionsIDSchema = v.InferOutput<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = v.partial(v.object({ success: v.boolean() }))

export type EndpointDeleteWebhooksIDSchema = v.InferOutput<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = v.partial(
  v.object({ data: v.array(AppSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetAppsSchema = v.InferOutput<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = v.partial(v.object({ data: v.array(AppSchema) }))

export type EndpointGetAppsIDSchema = v.InferOutput<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = v.partial(
  v.object({ data: v.array(BubbleSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetAudiencesSchema = v.InferOutput<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = v.partial(v.object({ data: v.array(BubbleSchema) }))

export type EndpointGetAudiencesIDSchema = v.InferOutput<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        conversations: v.array(v.string()),
        locations: v.array(v.string()),
        matches: v.array(v.string()),
        people: v.array(v.string()),
      }),
    ),
  }),
)

export type EndpointGetAutocompletesSchema = v.InferOutput<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = v.partial(
  v.object({ data: v.array(ConversationSchema) }),
)

export type EndpointGetConversationsIDSchema = v.InferOutput<
  typeof EndpointGetConversationsIDSchema
>

export const EndpointGetConversationsIDMessagesSchema = v.partial(
  v.object({ data: v.array(MessageSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetConversationsIDMessagesSchema = v.InferOutput<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          archived_status: v.boolean(),
          bubbled: v.partial(v.object({ latest_message: MessageSchema })),
          conversation: ConversationSchema,
          earliest_unseen_message: MessageSchema,
          new_message_count: v.number(),
        }),
      ),
    ),
  }),
)

export type EndpointGetConversationsIDStatusesSchema = v.InferOutput<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          archived_status: v.boolean(),
          bubbled: v.partial(v.object({ latest_message: MessageSchema })),
          conversation: ConversationSchema,
          earliest_unseen_message: MessageSchema,
          new_message_count: v.number(),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointGetConversationsStatusesSchema = v.InferOutput<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = v.partial(
  v.object({ data: v.array(GroupSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetGroupsSchema = v.InferOutput<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = v.partial(v.object({ data: v.array(GroupSchema) }))

export type EndpointGetGroupsIDSchema = v.InferOutput<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          group: GroupSchema,
          member: UserSchema,
          privileges: v.partial(v.object({ moderator: v.boolean(), owner: v.boolean() })),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointGetGroupsIDMembershipsSchema = v.InferOutput<
  typeof EndpointGetGroupsIDMembershipsSchema
>

export const EndpointGetGroupsIDMessagesSchema = v.partial(
  v.object({ data: v.array(GroupMessageSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetGroupsIDMessagesSchema = v.InferOutput<
  typeof EndpointGetGroupsIDMessagesSchema
>

export const EndpointGetGroupsIDStatusesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          earliest_unseen_message: GroupMessageSchema,
          group: GroupSchema,
          membership_status: v.boolean(),
          new_message_count: v.number(),
        }),
      ),
    ),
  }),
)

export type EndpointGetGroupsIDStatusesSchema = v.InferOutput<
  typeof EndpointGetGroupsIDStatusesSchema
>

export const EndpointGetGroupsMessagesIDSchema = v.partial(
  v.object({ data: v.array(GroupMessageSchema) }),
)

export type EndpointGetGroupsMessagesIDSchema = v.InferOutput<
  typeof EndpointGetGroupsMessagesIDSchema
>

export const GroupMessageDataSchema = v.object({
  app: v.optional(AppSchema),
  content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
  id: v.number(),
  message: v.optional(GroupMessageSchema),
  owner: v.optional(UserSchema),
  settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
  status: v.optional(
    v.partial(
      v.object({
        last_updated_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
})

export type GroupMessageDataSchema = v.InferOutput<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = v.partial(
  v.object({ data: v.array(GroupMessageDataSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetGroupsMessagesIDMetadataSchema = v.InferOutput<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type EndpointGetGroupsMessagesIDMetadataCollectionsSchema = v.InferOutput<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          earliest_unseen_message: GroupMessageSchema,
          group: GroupSchema,
          new_message_count: v.number(),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointGetGroupsStatusesSchema = v.InferOutput<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = v.partial(v.object({ data: v.array(v.string()) }))

export type EndpointGetIndustriesSchema = v.InferOutput<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(v.object({ alt: v.string(), emoticon: v.string(), image: v.string() })),
    ),
  }),
)

export type EndpointGetMarkdownEmoticonsSchema = v.InferOutput<
  typeof EndpointGetMarkdownEmoticonsSchema
>

export const EndpointGetMessagesIDSchema = v.partial(v.object({ data: v.array(MessageSchema) }))

export type EndpointGetMessagesIDSchema = v.InferOutput<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = v.object({
  app: v.optional(AppSchema),
  content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
  id: v.number(),
  message: v.optional(MessageSchema),
  owner: v.optional(UserSchema),
  settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
  status: v.optional(
    v.partial(
      v.object({
        last_updated_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
})

export type MessageDataSchema = v.InferOutput<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = v.partial(
  v.object({ data: v.array(MessageDataSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetMessagesIDMetadataSchema = v.InferOutput<
  typeof EndpointGetMessagesIDMetadataSchema
>

export const EndpointGetMessagesIDMetadataCollectionsSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type EndpointGetMessagesIDMetadataCollectionsSchema = v.InferOutput<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = v.partial(
  v.object({ data: v.array(UserSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetUsersSchema = v.InferOutput<typeof EndpointGetUsersSchema>

export const MeSchema = v.object({
  business_card: v.optional(
    v.partial(
      v.object({
        company_name: v.string(),
        company_size: v.string(),
        headline: v.string(),
        industry: v.string(),
        interest_tags: v.array(v.string()),
        job_position: v.string(),
        summary: v.string(),
        website: v.partial(
          v.object({
            thumbshot_uri: v.pipe(v.string(), v.url()),
            url: v.pipe(v.string(), v.url()),
          }),
        ),
      }),
    ),
  ),
  community_persona: v.optional(MemberSchema),
  id: v.number(),
  location: v.optional(
    v.partial(
      v.object({
        city: v.string(),
        country: v.number(),
        ip_address: v.string(),
        latitude: v.string(),
        longitude: v.string(),
        region: v.string(),
      }),
    ),
  ),
  matching: v.optional(
    v.partial(
      v.object({
        goals: v.array(v.string()),
        interest_tags: v.array(v.string()),
        location_importance: v.string(),
        targeted_industry: v.string(),
      }),
    ),
  ),
  profile: v.optional(
    v.partial(
      v.object({ first_name: v.string(), introduction: v.string(), last_name: v.string() }),
    ),
  ),
  settings: v.optional(
    v.partial(
      v.object({
        email: v.string(),
        email_verified: v.boolean(),
        notifications: v.string(),
        timezone: v.number(),
      }),
    ),
  ),
  usage: v.optional(
    v.partial(
      v.object({
        available_status: v.boolean(),
        joined_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        last_activity_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        online_status: v.boolean(),
      }),
    ),
  ),
})

export type MeSchema = v.InferOutput<typeof MeSchema>

export const EndpointGetUsers2Schema = v.partial(v.object({ data: MeSchema }))

export type EndpointGetUsers2Schema = v.InferOutput<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = v.partial(v.object({ data: v.array(UserSchema) }))

export type EndpointGetUsersIDSchema = v.InferOutput<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = v.partial(v.object({ data: v.array(GroupSchema) }))

export type EndpointGetUsersIDGroupsSchema = v.InferOutput<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = v.partial(
  v.object({ data: v.array(GroupMessageSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetUsersIDGroupsMessagesSchema = v.InferOutput<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = v.object({
  app: v.optional(AppSchema),
  content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
  id: v.number(),
  owner: v.optional(UserSchema),
  settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
  status: v.optional(
    v.partial(
      v.object({
        last_updated_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  user: v.optional(UserSchema),
})

export type UserDataSchema = v.InferOutput<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = v.partial(
  v.object({ data: v.array(UserDataSchema), pagination: ApiPaginationSchema }),
)

export type EndpointGetUsersIDMetadataSchema = v.InferOutput<
  typeof EndpointGetUsersIDMetadataSchema
>

export const EndpointGetUsersIDMetadataCollectionsSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type EndpointGetUsersIDMetadataCollectionsSchema = v.InferOutput<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = v.object({
  app: v.optional(AppSchema),
  category: v.optional(v.string()),
  id: v.number(),
  organization: v.optional(
    v.partial(
      v.object({
        industry: v.string(),
        name: v.string(),
        size: v.string(),
        ticker: v.string(),
        type: v.string(),
        url: v.pipe(v.string(), v.url()),
      }),
    ),
  ),
  role: v.optional(
    v.partial(
      v.object({
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        summary: v.string(),
        title: v.string(),
      }),
    ),
  ),
  user: v.optional(UserSchema),
})

export type PositionSchema = v.InferOutput<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = v.partial(
  v.object({ data: v.array(PositionSchema) }),
)

export type EndpointGetUsersIDPositionsSchema = v.InferOutput<
  typeof EndpointGetUsersIDPositionsSchema
>

export const EndpointGetUsersIDSynergiesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          additional: v.partial(
            v.object({ metadata_count: v.number(), positions_count: v.number() }),
          ),
          conversation: ConversationSchema,
          match: v.partial(
            v.object({
              algorithmic_match: v.boolean(),
              complementary_goals: v.array(v.string()),
              distance_away: v.partial(
                v.object({
                  miles: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
              industry: v.partial(
                v.object({
                  complementary: v.boolean(),
                  mutual_match: v.boolean(),
                  similar: v.boolean(),
                }),
              ),
              mutual_connections: v.partial(v.object({ count: v.number() })),
              recommendation_strength: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
          meet: v.partial(
            v.object({
              payment: v.partial(
                v.object({ paypal: v.partial(v.object({ url: v.pipe(v.string(), v.url()) })) }),
              ),
              price_usd: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
          relationship: v.partial(
            v.object({
              existing_bubbled_conversation: v.boolean(),
              existing_conversation: v.boolean(),
              muted: v.boolean(),
              skipped: v.boolean(),
            }),
          ),
        }),
      ),
    ),
  }),
)

export type EndpointGetUsersIDSynergiesSchema = v.InferOutput<
  typeof EndpointGetUsersIDSynergiesSchema
>

export const EndpointGetUsersNearbySchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          distance_away: v.partial(
            v.object({
              miles: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
          user: UserSchema,
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointGetUsersNearbySchema = v.InferOutput<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = v.object({
  app: v.optional(AppSchema),
  event: v.optional(v.partial(v.object({ action: v.string() }))),
  id: v.number(),
  name: v.optional(v.string()),
  object: v.optional(v.partial(v.object({ id: v.number(), type: v.string() }))),
  uri: v.optional(v.pipe(v.string(), v.url())),
  user: v.optional(UserSchema),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = v.partial(v.object({ data: v.array(WebhookSchema) }))

export type EndpointGetWebhooksSchema = v.InferOutput<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = v.partial(
  v.object({
    data: v.partial(v.object({ archived_status: v.boolean(), conversation: ConversationSchema })),
    success: v.boolean(),
  }),
)

export type EndpointPatchConversationsIDStatusesSchema = v.InferOutput<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = v.partial(
  v.object({ data: GroupSchema, success: v.boolean() }),
)

export type EndpointPatchGroupsIDSchema = v.InferOutput<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          group: GroupSchema,
          member: UserSchema,
          privileges: v.partial(v.object({ moderator: v.boolean() })),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
    success: v.boolean(),
  }),
)

export type EndpointPatchGroupsIDMembershipsSchema = v.InferOutput<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = v.partial(
  v.object({ data: PositionSchema, success: v.boolean() }),
)

export type EndpointPatchPositionsIDSchema = v.InferOutput<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = v.partial(
  v.object({ data: MeSchema, success: v.boolean() }),
)

export type EndpointPatchUsersSchema = v.InferOutput<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({ relationship: v.partial(v.object({ muted: v.boolean(), skipped: v.boolean() })) }),
    ),
    success: v.boolean(),
  }),
)

export type EndpointPatchUsersIDSynergiesSchema = v.InferOutput<
  typeof EndpointPatchUsersIDSynergiesSchema
>

export const EndpointPostAudiencesIDMembershipsSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({ audience: v.partial(v.object({ id: v.number() })), member: UserSchema }),
    ),
    success: v.boolean(),
  }),
)

export type EndpointPostAudiencesIDMembershipsSchema = v.InferOutput<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = v.partial(
  v.object({ data: MessageSchema, success: v.boolean() }),
)

export type EndpointPostConversationsIDMessagesSchema = v.InferOutput<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          author_count: v.number(),
          conversation_count: v.number(),
          conversation_id: v.number(),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          first_message: MessageSchema,
          last_message: MessageSchema,
          message_count: v.number(),
          my_message_count: v.number(),
          navigation: v.partial(
            v.object({
              earliest_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              next_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              previous_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostConversationsIDSchedulesSchema = v.InferOutput<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          message: MessageSchema,
          relevance: v.partial(
            v.object({
              score: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostConversationsIDSearchesSchema = v.InferOutput<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          author_count: v.number(),
          conversation_count: v.number(),
          conversation_id: v.number(),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          first_message: MessageSchema,
          last_message: MessageSchema,
          message_count: v.number(),
          my_message_count: v.number(),
          navigation: v.partial(
            v.object({
              earliest_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              next_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              previous_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostConversationsSchedulesSchema = v.InferOutput<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          message: MessageSchema,
          relevance: v.partial(
            v.object({
              score: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostConversationsSearchesSchema = v.InferOutput<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = v.partial(
  v.object({ data: GroupSchema, success: v.boolean() }),
)

export type EndpointPostGroupsSchema = v.InferOutput<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = v.partial(
  v.object({
    data: v.partial(v.object({ group: GroupSchema, member: UserSchema })),
    success: v.boolean(),
  }),
)

export type EndpointPostGroupsIDMembershipsSchema = v.InferOutput<
  typeof EndpointPostGroupsIDMembershipsSchema
>

export const EndpointPostGroupsIDMessagesSchema = v.partial(
  v.object({ data: v.array(GroupMessageSchema), success: v.boolean() }),
)

export type EndpointPostGroupsIDMessagesSchema = v.InferOutput<
  typeof EndpointPostGroupsIDMessagesSchema
>

export const EndpointPostGroupsIDSchedulesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          author_count: v.number(),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          first_message: GroupMessageSchema,
          group_count: v.number(),
          group_id: v.number(),
          last_message: GroupMessageSchema,
          message_count: v.number(),
          my_message_count: v.number(),
          navigation: v.partial(
            v.object({
              earliest_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              next_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              previous_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostGroupsIDSchedulesSchema = v.InferOutput<
  typeof EndpointPostGroupsIDSchedulesSchema
>

export const EndpointPostGroupsMessagesIDMetadataSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() }),
)

export type EndpointPostGroupsMessagesIDMetadataSchema = v.InferOutput<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          matched_metadata: v.record(v.string(), v.array(v.string())),
          message: GroupMessageSchema,
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostGroupsMessagesMetadataFiltersSchema = v.InferOutput<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          author_count: v.number(),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          first_message: GroupMessageSchema,
          group_count: v.number(),
          group_id: v.number(),
          last_message: GroupMessageSchema,
          message_count: v.number(),
          my_message_count: v.number(),
          navigation: v.partial(
            v.object({
              earliest_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              next_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              previous_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostGroupsSchedulesSchema = v.InferOutput<
  typeof EndpointPostGroupsSchedulesSchema
>

export const EndpointPostMarkdownSchema = v.partial(
  v.object({ data: v.partial(v.object({ parsed: v.string(), raw: v.string() })) }),
)

export type EndpointPostMarkdownSchema = v.InferOutput<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() }),
)

export type EndpointPostMessagesIDMetadataSchema = v.InferOutput<
  typeof EndpointPostMessagesIDMetadataSchema
>

export const EndpointPostMessagesMetadataFiltersSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          matched_metadata: v.record(v.string(), v.array(v.string())),
          message: MessageSchema,
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostMessagesMetadataFiltersSchema = v.InferOutput<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = v.partial(
  v.object({ data: PositionSchema, success: v.boolean() }),
)

export type EndpointPostPositionsSchema = v.InferOutput<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = v.partial(
  v.object({ data: MessageSchema, success: v.boolean() }),
)

export type EndpointPostUsersIDMessagesSchema = v.InferOutput<
  typeof EndpointPostUsersIDMessagesSchema
>

export const EndpointPostUsersIDMetadataSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() }),
)

export type EndpointPostUsersIDMetadataSchema = v.InferOutput<
  typeof EndpointPostUsersIDMetadataSchema
>

export const EndpointPostUsersInvitesSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        discovered: v.partial(v.object({ users: v.array(UserSchema) })),
        emailed: v.partial(v.object({ emails: v.array(v.string()) })),
        existing: v.partial(v.object({ conversations: v.array(UserSchema) })),
        invalid: v.partial(v.object({ emails: v.array(v.string()) })),
      }),
    ),
    success: v.boolean(),
  }),
)

export type EndpointPostUsersInvitesSchema = v.InferOutput<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({ matched_metadata: v.record(v.string(), v.array(v.string())), user: UserSchema }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostUsersMetadataFiltersSchema = v.InferOutput<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          relevance: v.partial(
            v.object({
              score: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            }),
          ),
          user: UserSchema,
        }),
      ),
    ),
    pagination: ApiPaginationSchema,
  }),
)

export type EndpointPostUsersSearchesSchema = v.InferOutput<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = v.partial(
  v.object({ data: WebhookSchema, success: v.boolean() }),
)

export type EndpointPostWebhooksSchema = v.InferOutput<typeof EndpointPostWebhooksSchema>
