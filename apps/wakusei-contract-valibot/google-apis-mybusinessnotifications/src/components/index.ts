import * as v from 'valibot'

export const NotificationSettingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name this setting is for. This is of the form `accounts/{account_id}/notificationSetting`.',
        ),
      ),
      notificationTypes: v.pipe(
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
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Optional. The Google Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Pub/Sub topic.',
        ),
      ),
    }),
  ),
  v.description(
    'A Google Pub/Sub topic where notifications can be published when a location is updated or has a new review. There will be only one notification setting resource per-account.',
  ),
)

export type NotificationSettingSchema = v.InferOutput<typeof NotificationSettingSchema>
