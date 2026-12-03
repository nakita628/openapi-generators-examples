import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertReportSchema,
  AlertStatusCodesSchema,
  ChangeAlertStatusMultipleInfoSchema,
  OverviewAlertPagedResultsPublicSchema,
  OverviewAlertSchema,
  PagedResultsPublicContinuationTokenSchema,
  RaiseAlertInfoSchema,
  StatusChangeScopeSchema,
} from '../components'

export const postAlerts = os
  .route({
    method: 'POST',
    path: '/alerts',
    tags: ['Alerts'],
    summary: 'Trigger Alert',
    description:
      'Triggers a new alert for your team. All team members on duty will receive alert notifications.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(RaiseAlertInfoSchema)
  .output(AlertInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAcknowledgeAll = os
  .route({
    method: 'POST',
    path: '/alerts/acknowledgeAll',
    tags: ['Alerts'],
    summary: 'Confirms all visible alerts',
    description:
      'This method confirms all unhandled alerts your team currently has by a specific user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      userId: v.optional(v.string()),
      categoryIds: v.optional(v.nullable(v.array(v.string()))),
      maxDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      minDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      scope: v.optional(StatusChangeScopeSchema),
      teamIds: v.optional(v.nullable(v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAcknowledgeMultiple = os
  .route({
    method: 'POST',
    path: '/alerts/acknowledgeMultiple',
    tags: ['Alerts'],
    summary: 'Acknowlegde multiple alerts',
    description: 'This method confirms all alerts provided.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(ChangeAlertStatusMultipleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsCloseAll = os
  .route({
    method: 'POST',
    path: '/alerts/closeAll',
    tags: ['Alerts'],
    summary: 'Close all acknowledged alerts.',
    description: 'This method closes all acknowledged alerts your team currently has.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      userId: v.optional(v.string()),
      categoryIds: v.optional(v.nullable(v.array(v.string()))),
      maxDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      minDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      scope: v.optional(StatusChangeScopeSchema),
      teamIds: v.optional(v.nullable(v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsCloseMultiple = os
  .route({
    method: 'POST',
    path: '/alerts/closeMultiple',
    tags: ['Alerts'],
    summary: 'Close multiple alerts',
    description: 'This method closes all alerts provided.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(ChangeAlertStatusMultipleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsPaged = os
  .route({
    method: 'POST',
    path: '/alerts/paged',
    tags: ['Alerts'],
    summary: 'Gets alerts paged',
    successDescription:
      'Returns a paged result with found alerts and continuation token if more alerts are in the database.',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userId: v.optional(v.string()),
      alertIds: v.optional(v.nullable(v.array(v.string()))),
      alertsAfterId: v.optional(v.nullable(v.string())),
      categoryIds: v.optional(v.nullable(v.array(v.string()))),
      continuationToken: v.optional(PagedResultsPublicContinuationTokenSchema),
      maxCreationDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      minCreationDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      modifiedSince: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      showPersonalHiddenCategories: v.optional(v.boolean()),
      statusCodes: v.optional(AlertStatusCodesSchema),
      teamId: v.optional(v.nullable(v.string())),
      textToSearch: v.optional(v.nullable(v.string())),
    }),
  )
  .output(OverviewAlertPagedResultsPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsReport = os
  .route({
    method: 'GET',
    path: '/alerts/report',
    tags: ['Alerts'],
    summary: 'Get Alert Report',
    description:
      'Returns information about the occurred alert volume in different time periods as well as information about the\r\nresponse behaviour (amount of confirmed and unhandled alerts) of your team members.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .output(AlertReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsUndoAcknowledgeMultiple = os
  .route({
    method: 'POST',
    path: '/alerts/undoAcknowledgeMultiple',
    tags: ['Alerts'],
    summary: 'Queue undo of multiple acknowledgments.',
    description:
      'This method tries to undo the acknowledgement of multiple alerts via a queue. The operation is handled in the background.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(ChangeAlertStatusMultipleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsUndoCloseMultiple = os
  .route({
    method: 'POST',
    path: '/alerts/undoCloseMultiple',
    tags: ['Alerts'],
    summary: 'Withdraw closure of multiple alerts',
    description:
      'This method tries to undo multiple alert closes. The operation is handled in the background.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(ChangeAlertStatusMultipleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}',
    tags: ['Alerts'],
    summary: 'Get Alert',
    description: 'Gets an alert by id.',
    successDescription: 'Success',
  })
  .input(v.object({ alertId: v.string() }))
  .output(AlertInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/alerts/{alertId}/acknowledge',
    tags: ['Alerts'],
    summary: 'Acknowledge an alert',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alertId: v.string(),
      description: v.optional(v.nullable(v.string())),
      userId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(AlertInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdAnnotate = os
  .route({
    method: 'POST',
    path: '/alerts/{alertId}/annotate',
    tags: ['Alerts'],
    summary: 'Annotate Alert',
    description: 'Annotates an alert by given Annotation Info.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alertId: v.string(),
      annotationType: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.optional(v.nullable(v.string())),
      text: v.optional(v.nullable(v.string())),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      userId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(AlertAnnotationInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdAnnotations = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}/annotations',
    tags: ['Alerts'],
    summary: 'Get annotations of an alert',
    description: 'Get annotations of an alert by id.',
    successDescription: 'Success',
  })
  .input(v.object({ alertId: v.string() }))
  .output(v.array(AlertAnnotationInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdAttachments = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}/attachments',
    tags: ['Alerts'],
    summary: 'Get attachments of an alert',
    description: 'Get attachments of an alert by id.',
    successDescription: 'Success',
  })
  .input(v.object({ alertId: v.string() }))
  .output(v.array(AlertAttachmentInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}/attachments/{attachmentId}',
    tags: ['Alerts'],
    summary: 'Gets a specified attachment of a specified alert.',
    successDescription: 'Returns the attachment image with additional meta information.',
  })
  .input(
    v.object({
      alertId: v.string(),
      attachmentId: v.string(),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      scale: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdClose = os
  .route({
    method: 'POST',
    path: '/alerts/{alertId}/close',
    tags: ['Alerts'],
    summary: 'Close an alert',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alertId: v.string(),
      description: v.optional(v.nullable(v.string())),
      userId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(AlertInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdNotifications = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}/notifications',
    tags: ['Alerts'],
    summary: 'Get alert notifications',
    description: 'Get notifications of all users by alert id.',
    successDescription: 'Success',
  })
  .input(v.object({ alertId: v.string() }))
  .output(v.array(AlertNotificationInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdOverview = os
  .route({
    method: 'GET',
    path: '/alerts/{alertId}/overview',
    tags: ['Alerts'],
    summary: 'Get an overview alert.',
    description: 'Get overview alert by id.',
    successDescription: 'Returns alert with all information attached.',
  })
  .input(v.object({ alertId: v.string() }))
  .output(OverviewAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdUndoAcknowledge = os
  .route({
    method: 'POST',
    path: '/alerts/{alertId}/undoAcknowledge',
    tags: ['Alerts'],
    summary: 'Undo the acknowledgement of an alert.',
    description: 'This method tries to undo an alert acknowledgement.',
    successDescription: 'Returns updated alert.',
  })
  .input(
    v.object({
      alertId: v.string(),
      description: v.optional(v.nullable(v.string())),
      userId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(OverviewAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdUndoClose = os
  .route({
    method: 'POST',
    path: '/alerts/{alertId}/undoClose',
    tags: ['Alerts'],
    summary: 'Undo the closure of an alert.',
    description: 'This method tries to undo an alert close.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alertId: v.string(),
      description: v.optional(v.nullable(v.string())),
      userId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(OverviewAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
