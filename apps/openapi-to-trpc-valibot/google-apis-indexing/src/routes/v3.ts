import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3UrlNotificationsMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          url: v.string(),
        }),
      ),
    )
    .output(UrlNotificationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3UrlNotificationsPublish: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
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
    )
    .output(PublishUrlNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
