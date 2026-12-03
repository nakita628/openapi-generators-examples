import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSettingSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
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
        name: z.string(),
      }),
    )
    .output(NotificationSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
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
        name: z.string(),
        updateMask: z.string().exactOptional(),
        notificationTypes: z
          .array(
            z.enum([
              'NOTIFICATION_TYPE_UNSPECIFIED',
              'GOOGLE_UPDATE',
              'NEW_REVIEW',
              'UPDATED_REVIEW',
              'NEW_CUSTOMER_MEDIA',
              'NEW_QUESTION',
              'UPDATED_QUESTION',
              'NEW_ANSWER',
              'UPDATED_ANSWER',
              'DUPLICATE_LOCATION',
              'LOSS_OF_VOICE_OF_MERCHANT',
              'VOICE_OF_MERCHANT_UPDATED',
            ]),
          )
          .meta({
            description:
              'The types of notifications that will be sent to the Pub/Sub topic. To stop receiving notifications entirely, use NotificationSettings.UpdateNotificationSetting with an empty notification_types or set the pubsub_topic to an empty string.',
          })
          .exactOptional(),
        pubsubTopic: z
          .string()
          .meta({
            description:
              'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
          })
          .exactOptional(),
      }),
    )
    .output(NotificationSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
