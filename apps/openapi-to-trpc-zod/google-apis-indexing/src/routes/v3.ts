import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3UrlNotificationsMetadata: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(UrlNotificationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3UrlNotificationsPublish: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
