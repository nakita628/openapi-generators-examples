import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from './components'

export const contract = {
  getV3UrlNotificationsMetadata: oc
    .route({
      method: 'GET',
      path: '/v3/urlNotifications/metadata',
      tags: ['urlNotifications'],
      description:
        'Gets metadata about a Web Document. This method can _only_ be used to query URLs that were previously seen in successful Indexing API notifications. Includes the latest `UrlNotification` received via this API.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    )
    .output(UrlNotificationMetadataSchema),
  postV3UrlNotificationsPublish: oc
    .route({
      method: 'POST',
      path: '/v3/urlNotifications:publish',
      tags: ['urlNotifications'],
      description: 'Notifies that a URL has been updated or deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        notifyTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED']),
            v.description('The URL life cycle event that Google is being notified about.'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
            ),
          ),
        ),
      }),
    )
    .output(PublishUrlNotificationResponseSchema),
}
