import { Schema } from 'effect'

export const UrlNotificationSchema = Schema.Struct({
  notifyTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED']).annotate({
      description: 'The URL life cycle event that Google is being notified about.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
    }),
  ),
}).annotate({
  description:
    '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
})

export type UrlNotificationSchema = Schema.Schema.Type<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = Schema.Struct({
  latestRemove: Schema.optionalKey(
    UrlNotificationSchema.annotate({
      description: 'Latest notification received with type `URL_REMOVED`.',
    }),
  ),
  latestUpdate: Schema.optionalKey(
    UrlNotificationSchema.annotate({
      description: 'Latest notification received with type `URL_UPDATED`.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to which this metadata refers.' }),
  ),
}).annotate({
  description:
    'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
})

export type UrlNotificationMetadataSchema = Schema.Schema.Type<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = Schema.Struct({
  urlNotificationMetadata: Schema.optionalKey(
    UrlNotificationMetadataSchema.annotate({
      description: 'Description of the notification events received for this URL.',
    }),
  ),
}).annotate({ description: 'Output for PublishUrlNotification' })

export type PublishUrlNotificationResponseSchema = Schema.Schema.Type<
  typeof PublishUrlNotificationResponseSchema
>
