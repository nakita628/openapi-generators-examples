import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      userId: z.string().exactOptional(),
      categoryIds: z.array(z.string()).nullable().exactOptional(),
      maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      scope: StatusChangeScopeSchema.exactOptional(),
      teamIds: z.array(z.string()).nullable().exactOptional(),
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
    z.object({
      userId: z.string().exactOptional(),
      categoryIds: z.array(z.string()).nullable().exactOptional(),
      maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      scope: StatusChangeScopeSchema.exactOptional(),
      teamIds: z.array(z.string()).nullable().exactOptional(),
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z.string().exactOptional(),
      alertIds: z.array(z.string()).nullable().exactOptional(),
      alertsAfterId: z.string().nullable().exactOptional(),
      categoryIds: z.array(z.string()).nullable().exactOptional(),
      continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
      maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      showPersonalHiddenCategories: z.boolean().exactOptional(),
      statusCodes: AlertStatusCodesSchema.exactOptional(),
      teamId: z.string().nullable().exactOptional(),
      textToSearch: z.string().nullable().exactOptional(),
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
  .input(z.object({ userId: z.string().exactOptional() }))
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
  .input(z.object({ alertId: z.string() }))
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
    z.object({
      alertId: z.string(),
      description: z.string().nullable().exactOptional(),
      userId: z.string().nullable().exactOptional(),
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
    z.object({
      alertId: z.string(),
      annotationType: z.int32().exactOptional(),
      id: z.string().nullable().exactOptional(),
      text: z.string().nullable().exactOptional(),
      timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      userId: z.string().nullable().exactOptional(),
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
  .input(z.object({ alertId: z.string() }))
  .output(z.array(AlertAnnotationInfoSchema))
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
  .input(z.object({ alertId: z.string() }))
  .output(z.array(AlertAttachmentInfoSchema))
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
    z.object({
      alertId: z.string(),
      attachmentId: z.string(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      scale: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.file())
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
    z.object({
      alertId: z.string(),
      description: z.string().nullable().exactOptional(),
      userId: z.string().nullable().exactOptional(),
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
  .input(z.object({ alertId: z.string() }))
  .output(z.array(AlertNotificationInfoSchema))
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
  .input(z.object({ alertId: z.string() }))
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
    z.object({
      alertId: z.string(),
      description: z.string().nullable().exactOptional(),
      userId: z.string().nullable().exactOptional(),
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
    z.object({
      alertId: z.string(),
      description: z.string().nullable().exactOptional(),
      userId: z.string().nullable().exactOptional(),
    }),
  )
  .output(OverviewAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
