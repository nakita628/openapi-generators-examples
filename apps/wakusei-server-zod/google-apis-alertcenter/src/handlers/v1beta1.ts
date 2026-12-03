import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AlertFeedbackSchema,
  AlertMetadataSchema,
  AlertSchema,
  BatchDeleteAlertsResponseSchema,
  BatchUndeleteAlertsResponseSchema,
  EmptySchema,
  ListAlertFeedbackResponseSchema,
  ListAlertsResponseSchema,
  NotificationSchema,
  SettingsSchema,
} from '../components'

export const getV1beta1Alerts = os
  .route({
    method: 'GET',
    path: '/v1beta1/alerts',
    tags: ['alerts'],
    description: 'Lists the alerts.',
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
      customerId: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AlertsAlertId = os
  .route({
    method: 'GET',
    path: '/v1beta1/alerts/{alertId}',
    tags: ['alerts'],
    description:
      'Gets the specified alert. Attempting to get a nonexistent alert returns `NOT_FOUND` error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z.string().exactOptional(),
    }),
  )
  .output(AlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1AlertsAlertId = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/alerts/{alertId}',
    tags: ['alerts'],
    description:
      'Marks the specified alert for deletion. An alert that has been marked for deletion is removed from Alert Center after 30 days. Marking an alert for deletion has no effect on an alert which has already been marked for deletion. Attempting to mark a nonexistent alert for deletion results in a `NOT_FOUND` error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AlertsAlertIdFeedback = os
  .route({
    method: 'GET',
    path: '/v1beta1/alerts/{alertId}/feedback',
    tags: ['alerts'],
    description:
      'Lists all the feedback for an alert. Attempting to list feedbacks for a non-existent alert returns `NOT_FOUND` error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
  )
  .output(ListAlertFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1AlertsAlertIdFeedback = os
  .route({
    method: 'POST',
    path: '/v1beta1/alerts/{alertId}/feedback',
    tags: ['alerts'],
    description:
      "Creates new feedback for an alert. Attempting to create a feedback for a non-existent alert returns `NOT_FOUND` error. Attempting to create a feedback for an alert that is marked for deletion returns `FAILED_PRECONDITION' error.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The time this feedback was created.' })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Output only. The email of the user that provided the feedback.' })
        .exactOptional(),
      feedbackId: z
        .string()
        .meta({ description: 'Output only. The unique identifier for the feedback.' })
        .exactOptional(),
      type: z
        .enum(['ALERT_FEEDBACK_TYPE_UNSPECIFIED', 'NOT_USEFUL', 'SOMEWHAT_USEFUL', 'VERY_USEFUL'])
        .meta({ description: 'Required. The type of the feedback.' })
        .exactOptional(),
    }),
  )
  .output(AlertFeedbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AlertsAlertIdMetadata = os
  .route({
    method: 'GET',
    path: '/v1beta1/alerts/{alertId}/metadata',
    tags: ['alerts'],
    description:
      'Returns the metadata of an alert. Attempting to get metadata for a non-existent alert returns `NOT_FOUND` error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z.string().exactOptional(),
    }),
  )
  .output(AlertMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1AlertsAlertIdUndelete = os
  .route({
    method: 'POST',
    path: '/v1beta1/alerts/{alertId}:undelete',
    tags: ['alerts'],
    description:
      'Restores, or "undeletes", an alert that was marked for deletion within the past 30 days. Attempting to undelete an alert which was marked for deletion over 30 days ago (which has been removed from the Alert Center database) or a nonexistent alert returns a `NOT_FOUND` error. Attempting to undelete an alert which has not been marked for deletion has no effect.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alertId: z.string(),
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
      customerId: z
        .string()
        .meta({
          description:
            'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        })
        .exactOptional(),
    }),
  )
  .output(AlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1AlertsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v1beta1/alerts:batchDelete',
    tags: ['alerts'],
    description: 'Performs batch delete operation on alerts.',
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
      alertId: z
        .array(z.string())
        .meta({ description: 'Required. The list of alert IDs to delete.' })
        .exactOptional(),
      customerId: z
        .string()
        .meta({
          description:
            'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        })
        .exactOptional(),
    }),
  )
  .output(BatchDeleteAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1AlertsBatchUndelete = os
  .route({
    method: 'POST',
    path: '/v1beta1/alerts:batchUndelete',
    tags: ['alerts'],
    description: 'Performs batch undelete operation on alerts.',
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
      alertId: z
        .array(z.string())
        .meta({ description: 'Required. The list of alert IDs to undelete.' })
        .exactOptional(),
      customerId: z
        .string()
        .meta({
          description:
            'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
        })
        .exactOptional(),
    }),
  )
  .output(BatchUndeleteAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1Settings = os
  .route({
    method: 'GET',
    path: '/v1beta1/settings',
    tags: ['v1beta1'],
    description: 'Returns customer-level settings.',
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
      customerId: z.string().exactOptional(),
    }),
  )
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Settings = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/settings',
    tags: ['v1beta1'],
    description: 'Updates the customer-level settings.',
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
      customerId: z.string().exactOptional(),
      notifications: z
        .array(NotificationSchema)
        .meta({ description: 'The list of notifications.' })
        .exactOptional(),
    }),
  )
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
