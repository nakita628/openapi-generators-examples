import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'url?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'notifyTime?': type('string').describe(
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
        ),
        'type?': type(
          "'URL_NOTIFICATION_TYPE_UNSPECIFIED' | 'URL_UPDATED' | 'URL_DELETED'",
        ).describe('The URL life cycle event that Google is being notified about.'),
        'url?': type('string').describe(
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
        ),
      }),
    )
    .output(PublishUrlNotificationResponseSchema),
}
