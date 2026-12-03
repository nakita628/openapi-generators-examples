import * as v from 'valibot'

export const NotificationSeveritySchema = v.picklist(['critical', 'high', 'normal', 'low'])

export type NotificationSeveritySchema = v.InferOutput<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = v.object({
  title: v.pipe(v.string(), v.description('Notification title')),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional longer description for the notification')),
  ),
  link: v.optional(
    v.pipe(v.string(), v.description('Optional link where the notification is pointing to')),
  ),
  severity: v.optional(NotificationSeveritySchema),
  topic: v.optional(v.pipe(v.string(), v.description('Optional notification topic'))),
  scope: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
      ),
    ),
  ),
  icon: v.optional(v.pipe(v.string(), v.description('Optional notification icon'))),
  metadata: v.optional(
    v.pipe(v.any(), v.description('Optional additional customizable metadata.')),
  ),
})

export type NotificationPayloadSchema = v.InferOutput<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = v.pipe(
  v.object({
    title: v.string(),
    description: v.optional(v.nullable(v.string())),
    link: v.optional(v.nullable(v.string())),
    severity: v.optional(NotificationSeveritySchema),
    topic: v.optional(v.nullable(v.string())),
    scope: v.optional(v.nullable(v.string())),
    icon: v.optional(v.nullable(v.string())),
    metadata: v.optional(v.any()),
  }),
  v.description(
    'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  ),
)

export type NotificationResponsePayloadSchema = v.InferOutput<
  typeof NotificationResponsePayloadSchema
>

export const NotificationSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for the notification.')),
  user: v.pipe(
    v.nullable(v.string()),
    v.description('User entity reference, or null for broadcast notifications.'),
  ),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  saved: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  read: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  origin: v.pipe(v.string(), v.description("Origin of the notification (the sender's reference).")),
  payload: NotificationResponsePayloadSchema,
})

export type NotificationSchema = v.InferOutput<typeof NotificationSchema>

export const NotificationStatusSchema = v.object({
  unread: v.pipe(v.number(), v.integer()),
  read: v.pipe(v.number(), v.integer()),
})

export type NotificationStatusSchema = v.InferOutput<typeof NotificationStatusSchema>

export const TopicSettingSchema = v.object({ id: v.string(), enabled: v.boolean() })

export type TopicSettingSchema = v.InferOutput<typeof TopicSettingSchema>

export const OriginSettingSchema = v.object({
  id: v.string(),
  enabled: v.boolean(),
  topics: v.optional(v.array(TopicSettingSchema)),
})

export type OriginSettingSchema = v.InferOutput<typeof OriginSettingSchema>

export const ChannelSettingSchema = v.object({
  id: v.string(),
  enabled: v.optional(v.boolean()),
  origins: v.array(OriginSettingSchema),
})

export type ChannelSettingSchema = v.InferOutput<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = v.object({ channels: v.array(ChannelSettingSchema) })

export type NotificationSettingsSchema = v.InferOutput<typeof NotificationSettingsSchema>

export const EntityRefSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.description('A single entity ref, or a list of entity refs.'),
)

export type EntityRefSchema = v.InferOutput<typeof EntityRefSchema>

export const OrderFieldSchema = v.pipe(
  v.union([v.string(), v.array(v.string())]),
  v.description(
    'One or more "field,direction" pairs, given as a single string or an array of strings.',
  ),
)

export type OrderFieldSchema = v.InferOutput<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = v.union([
  v.object({
    type: v.literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: v.optional(EntityRefSchema),
  }),
  v.object({ type: v.literal('broadcast') }),
])

export type NotificationRecipientsSchema = v.InferOutput<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = v.object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptionsSchema = v.InferOutput<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = v.object({
  ids: v.array(v.string()),
  read: v.optional(v.boolean()),
  saved: v.optional(v.boolean()),
})

export type UpdateNotificationsRequestSchema = v.InferOutput<
  typeof UpdateNotificationsRequestSchema
>

export const ListNotificationsResponseSchema = v.object({
  totalCount: v.pipe(v.number(), v.integer()),
  notifications: v.array(NotificationSchema),
})

export type ListNotificationsResponseSchema = v.InferOutput<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = v.object({ topics: v.array(v.string()) })

export type GetTopicsResponseSchema = v.InferOutput<typeof GetTopicsResponseSchema>

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
