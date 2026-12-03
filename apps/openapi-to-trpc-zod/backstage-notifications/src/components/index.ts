import * as z from 'zod'

export const NotificationSeveritySchema = z.enum(['critical', 'high', 'normal', 'low'])

export type NotificationSeveritySchema = z.infer<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = z.object({
  title: z.string().meta({ description: 'Notification title' }),
  description: z
    .string()
    .meta({ description: 'Optional longer description for the notification' })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'Optional link where the notification is pointing to' })
    .exactOptional(),
  severity: NotificationSeveritySchema.exactOptional(),
  topic: z.string().meta({ description: 'Optional notification topic' }).exactOptional(),
  scope: z
    .string()
    .meta({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    })
    .exactOptional(),
  icon: z.string().meta({ description: 'Optional notification icon' }).exactOptional(),
  metadata: z
    .any()
    .meta({ description: 'Optional additional customizable metadata.' })
    .exactOptional(),
})

export type NotificationPayloadSchema = z.infer<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = z
  .object({
    title: z.string(),
    description: z.string().nullable().exactOptional(),
    link: z.string().nullable().exactOptional(),
    severity: NotificationSeveritySchema.exactOptional(),
    topic: z.string().nullable().exactOptional(),
    scope: z.string().nullable().exactOptional(),
    icon: z.string().nullable().exactOptional(),
    metadata: z.any().exactOptional(),
  })
  .meta({
    description:
      'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  })

export type NotificationResponsePayloadSchema = z.infer<typeof NotificationResponsePayloadSchema>

export const NotificationSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the notification.' }),
  user: z
    .string()
    .nullable()
    .meta({ description: 'User entity reference, or null for broadcast notifications.' }),
  created: z.iso.datetime({ offset: true }),
  saved: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  read: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  origin: z.string().meta({ description: "Origin of the notification (the sender's reference)." }),
  payload: NotificationResponsePayloadSchema,
})

export type NotificationSchema = z.infer<typeof NotificationSchema>

export const NotificationStatusSchema = z.object({ unread: z.int(), read: z.int() })

export type NotificationStatusSchema = z.infer<typeof NotificationStatusSchema>

export const TopicSettingSchema = z.object({ id: z.string(), enabled: z.boolean() })

export type TopicSettingSchema = z.infer<typeof TopicSettingSchema>

export const OriginSettingSchema = z.object({
  id: z.string(),
  enabled: z.boolean(),
  topics: z.array(TopicSettingSchema).exactOptional(),
})

export type OriginSettingSchema = z.infer<typeof OriginSettingSchema>

export const ChannelSettingSchema = z.object({
  id: z.string(),
  enabled: z.boolean().exactOptional(),
  origins: z.array(OriginSettingSchema),
})

export type ChannelSettingSchema = z.infer<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = z.object({ channels: z.array(ChannelSettingSchema) })

export type NotificationSettingsSchema = z.infer<typeof NotificationSettingsSchema>

export const EntityRefSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({ description: 'A single entity ref, or a list of entity refs.' })

export type EntityRefSchema = z.infer<typeof EntityRefSchema>

export const OrderFieldSchema = z
  .xor([z.string(), z.array(z.string())])
  .meta({
    description:
      'One or more "field,direction" pairs, given as a single string or an array of strings.',
  })

export type OrderFieldSchema = z.infer<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = z.xor([
  z.object({
    type: z.literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: EntityRefSchema.exactOptional(),
  }),
  z.object({ type: z.literal('broadcast') }),
])

export type NotificationRecipientsSchema = z.infer<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = z.object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptionsSchema = z.infer<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = z.object({
  ids: z.array(z.string()),
  read: z.boolean().exactOptional(),
  saved: z.boolean().exactOptional(),
})

export type UpdateNotificationsRequestSchema = z.infer<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = z.object({
  totalCount: z.int(),
  notifications: z.array(NotificationSchema),
})

export type ListNotificationsResponseSchema = z.infer<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = z.object({ topics: z.array(z.string()) })

export type GetTopicsResponseSchema = z.infer<typeof GetTopicsResponseSchema>

export const ErrorSchema = z.object({
  error: z.object({ name: z.string(), message: z.string() }),
  request: z.object({ method: z.string(), url: z.string() }),
  response: z.object({ statusCode: z.number() }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
