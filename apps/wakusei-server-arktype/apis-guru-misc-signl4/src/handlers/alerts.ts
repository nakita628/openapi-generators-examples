import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'userId?': type('string'),
      'categoryIds?': type('string[] | null'),
      'maxDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'minDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'scope?': StatusChangeScopeSchema,
      'teamIds?': type('string[] | null'),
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
    type({
      'userId?': type('string'),
      'categoryIds?': type('string[] | null'),
      'maxDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'minDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'scope?': StatusChangeScopeSchema,
      'teamIds?': type('string[] | null'),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': type('string'),
      'alertIds?': type('string[] | null'),
      'alertsAfterId?': type('string | null'),
      'categoryIds?': type('string[] | null'),
      'continuationToken?': PagedResultsPublicContinuationTokenSchema,
      'maxCreationDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'minCreationDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'modifiedSince?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'showPersonalHiddenCategories?': type('boolean'),
      'statusCodes?': AlertStatusCodesSchema,
      'teamId?': type('string | null'),
      'textToSearch?': type('string | null'),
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
  .input(type({ 'userId?': type('string') }))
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
  .input(type({ alertId: type('string') }))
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
    type({
      alertId: type('string'),
      'description?': type('string | null'),
      'userId?': type('string | null'),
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
    type({
      alertId: type('string'),
      'annotationType?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('string | null'),
      'text?': type('string | null'),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string | null'),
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
  .input(type({ alertId: type('string') }))
  .output(type(AlertAnnotationInfoSchema).array())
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
  .input(type({ alertId: type('string') }))
  .output(type(AlertAttachmentInfoSchema).array())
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
    type({
      alertId: type('string'),
      attachmentId: type('string'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'scale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('File'))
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
    type({
      alertId: type('string'),
      'description?': type('string | null'),
      'userId?': type('string | null'),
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
  .input(type({ alertId: type('string') }))
  .output(type(AlertNotificationInfoSchema).array())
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
  .input(type({ alertId: type('string') }))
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
    type({
      alertId: type('string'),
      'description?': type('string | null'),
      'userId?': type('string | null'),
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
    type({
      alertId: type('string'),
      'description?': type('string | null'),
      'userId?': type('string | null'),
    }),
  )
  .output(OverviewAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
