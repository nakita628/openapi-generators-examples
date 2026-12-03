import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationSettingSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(NotificationSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        notificationTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'The types of notifications that will be sent to the Pub/Sub topic. To stop receiving notifications entirely, use NotificationSettings.UpdateNotificationSetting with an empty notification_types or set the pubsub_topic to an empty string.',
            ),
          ),
        ),
        pubsubTopic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
            ),
          ),
        ),
      }),
    )
    .output(NotificationSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
