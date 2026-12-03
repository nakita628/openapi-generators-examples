import * as v from 'valibot'

export const UrlNotificationSchema = v.pipe(
  v.partial(
    v.object({
      notifyTime: v.pipe(
        v.string(),
        v.description(
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
        ),
      ),
      type: v.pipe(
        v.picklist(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED']),
        v.description('The URL life cycle event that Google is being notified about.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
        ),
      ),
    }),
  ),
  v.description(
    '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  ),
)

export type UrlNotificationSchema = v.InferOutput<typeof UrlNotificationSchema>

export const UrlNotificationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      latestRemove: v.pipe(
        UrlNotificationSchema,
        v.description('Latest notification received with type `URL_REMOVED`.'),
      ),
      latestUpdate: v.pipe(
        UrlNotificationSchema,
        v.description('Latest notification received with type `URL_UPDATED`.'),
      ),
      url: v.pipe(v.string(), v.description('URL to which this metadata refers.')),
    }),
  ),
  v.description(
    'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  ),
)

export type UrlNotificationMetadataSchema = v.InferOutput<typeof UrlNotificationMetadataSchema>

export const PublishUrlNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      urlNotificationMetadata: v.pipe(
        UrlNotificationMetadataSchema,
        v.description('Description of the notification events received for this URL.'),
      ),
    }),
  ),
  v.description('Output for PublishUrlNotification'),
)

export type PublishUrlNotificationResponseSchema = v.InferOutput<
  typeof PublishUrlNotificationResponseSchema
>
