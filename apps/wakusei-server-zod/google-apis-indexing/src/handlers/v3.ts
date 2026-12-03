import { os } from '@orpc/server'
import * as z from 'zod'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from '../components'

export const getV3UrlNotificationsMetadata = os
  .route({
    method: 'GET',
    path: '/v3/urlNotifications/metadata',
    tags: ['urlNotifications'],
    description:
      'Gets metadata about a Web Document. This method can _only_ be used to query URLs that were previously seen in successful Indexing API notifications. Includes the latest `UrlNotification` received via this API.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      url: z.string().exactOptional(),
    }),
  )
  .output(UrlNotificationMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3UrlNotificationsPublish = os
  .route({
    method: 'POST',
    path: '/v3/urlNotifications:publish',
    tags: ['urlNotifications'],
    description: 'Notifies that a URL has been updated or deleted.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      notifyTime: z
        .string()
        .meta({
          description:
            'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
        })
        .exactOptional(),
      type: z
        .enum(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED'])
        .meta({ description: 'The URL life cycle event that Google is being notified about.' })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
        })
        .exactOptional(),
    }),
  )
  .output(PublishUrlNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
