import { Schema } from 'effect'

export const NotificationSeveritySchema = Schema.Literals(['critical', 'high', 'normal', 'low'])

export type NotificationSeveritySchema = Schema.Schema.Type<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Notification title' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional longer description for the notification' }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link where the notification is pointing to' }),
  ),
  severity: Schema.optionalKey(NotificationSeveritySchema),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Optional notification topic' })),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    }),
  ),
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'Optional notification icon' })),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Optional additional customizable metadata.' }),
  ),
})

export type NotificationPayloadSchema = Schema.Schema.Type<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = Schema.Struct({
  title: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link: Schema.optionalKey(Schema.NullOr(Schema.String)),
  severity: Schema.optionalKey(NotificationSeveritySchema),
  topic: Schema.optionalKey(Schema.NullOr(Schema.String)),
  scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
  icon: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(Schema.Unknown),
}).annotate({
  description:
    'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
})

export type NotificationResponsePayloadSchema = Schema.Schema.Type<
  typeof NotificationResponsePayloadSchema
>

export const NotificationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the notification.' }),
  user: Schema.NullOr(Schema.String).annotate({
    description: 'User entity reference, or null for broadcast notifications.',
  }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  saved: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  read: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  origin: Schema.String.annotate({
    description: "Origin of the notification (the sender's reference).",
  }),
  payload: NotificationResponsePayloadSchema,
})

export type NotificationSchema = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationStatusSchema = Schema.Struct({
  unread: Schema.Number.check(Schema.isInt()),
  read: Schema.Number.check(Schema.isInt()),
})

export type NotificationStatusSchema = Schema.Schema.Type<typeof NotificationStatusSchema>

export const TopicSettingSchema = Schema.Struct({ id: Schema.String, enabled: Schema.Boolean })

export type TopicSettingSchema = Schema.Schema.Type<typeof TopicSettingSchema>

export const OriginSettingSchema = Schema.Struct({
  id: Schema.String,
  enabled: Schema.Boolean,
  topics: Schema.optionalKey(Schema.Array(TopicSettingSchema)),
})

export type OriginSettingSchema = Schema.Schema.Type<typeof OriginSettingSchema>

export const ChannelSettingSchema = Schema.Struct({
  id: Schema.String,
  enabled: Schema.optionalKey(Schema.Boolean),
  origins: Schema.Array(OriginSettingSchema),
})

export type ChannelSettingSchema = Schema.Schema.Type<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = Schema.Struct({
  channels: Schema.Array(ChannelSettingSchema),
})

export type NotificationSettingsSchema = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const EntityRefSchema = Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
  description: 'A single entity ref, or a list of entity refs.',
})

export type EntityRefSchema = Schema.Schema.Type<typeof EntityRefSchema>

export const OrderFieldSchema = Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate(
  {
    description:
      'One or more "field,direction" pairs, given as a single string or an array of strings.',
  },
)

export type OrderFieldSchema = Schema.Schema.Type<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: Schema.optionalKey(EntityRefSchema),
  }),
  Schema.Struct({ type: Schema.Literal('broadcast') }),
])

export type NotificationRecipientsSchema = Schema.Schema.Type<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = Schema.Struct({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptionsSchema = Schema.Schema.Type<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = Schema.Struct({
  ids: Schema.Array(Schema.String),
  read: Schema.optionalKey(Schema.Boolean),
  saved: Schema.optionalKey(Schema.Boolean),
})

export type UpdateNotificationsRequestSchema = Schema.Schema.Type<
  typeof UpdateNotificationsRequestSchema
>

export const ListNotificationsResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()),
  notifications: Schema.Array(NotificationSchema),
})

export type ListNotificationsResponseSchema = Schema.Schema.Type<
  typeof ListNotificationsResponseSchema
>

export const GetTopicsResponseSchema = Schema.Struct({ topics: Schema.Array(Schema.String) })

export type GetTopicsResponseSchema = Schema.Schema.Type<typeof GetTopicsResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
