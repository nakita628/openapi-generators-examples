import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'customerId?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string'),
      'filter?': type('string'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string'),
      'createTime?': type('string').describe('Output only. The time this feedback was created.'),
      'email?': type('string').describe(
        'Output only. The email of the user that provided the feedback.',
      ),
      'feedbackId?': type('string').describe(
        'Output only. The unique identifier for the feedback.',
      ),
      'type?': type(
        "'ALERT_FEEDBACK_TYPE_UNSPECIFIED' | 'NOT_USEFUL' | 'SOMEWHAT_USEFUL' | 'VERY_USEFUL'",
      ).describe('Required. The type of the feedback.'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string'),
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
    type({
      alertId: type('string'),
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
      'customerId?': type('string').describe(
        'Optional. The unique identifier of the Google Workspace account of the customer the alert is associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      ),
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
      'alertId?': type('string[]').describe('Required. The list of alert IDs to delete.'),
      'customerId?': type('string').describe(
        'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      ),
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
      'alertId?': type('string[]').describe('Required. The list of alert IDs to undelete.'),
      'customerId?': type('string').describe(
        'Optional. The unique identifier of the Google Workspace account of the customer the alerts are associated with. The `customer_id` must have the initial "C" stripped (for example, `046psxkn`). Inferred from the caller identity if not provided. [Find your customer ID](https://support.google.com/cloudidentity/answer/10070793).',
      ),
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
      'customerId?': type('string'),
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
      'customerId?': type('string'),
      'notifications?': type(NotificationSchema).array().describe('The list of notifications.'),
    }),
  )
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
