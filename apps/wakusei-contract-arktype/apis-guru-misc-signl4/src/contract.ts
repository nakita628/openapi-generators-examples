import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertAuditReportFileInfoSchema,
  AlertFilterActionsSchema,
  AlertFilterModesSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertReportSchema,
  AlertResponseModesSchema,
  AlertSettingsSchema,
  AlertStatusCodesSchema,
  CategoryAugmentationSchema,
  CategoryInfoOptionsSchema,
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  ChannelPriceInfoSchema,
  DutyAuditReportFileInfoSchema,
  EventParameterInfoSchema,
  EventSourceEndpointInfoSchema,
  EventStatusCodesSchema,
  InventoryScriptInfoSchema,
  InvitedUserInfoSchema,
  KeywordMatchingTypeSchema,
  OverviewAlertPagedResultsPublicSchema,
  OverviewAlertSchema,
  OverviewEventPagedResultsPublicSchema,
  OverviewEventSchema,
  PagedResultsPublicContinuationTokenSchema,
  PersistentNotificationModesSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  RaiseAlertInfoSchema,
  ScheduleInfoSchema,
  ScriptInstanceDetailsSchema,
  ScriptInstanceInfoRuntimeInformationModelSchema,
  StatusChangeScopeSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  TeamCategoryOptOutModesSchema,
  TeamDutySummaryInfoSchema,
  TeamInfoSchema,
  TeamSetupProgressSchema,
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserInvitationResultSchema,
  UserInviteSchema,
  UserLicenseInfoSchema,
  UserSetupProgressSchema,
  WebhookBaseInfoSchema,
  WebhookInfoSchema,
} from './components'

export const contract = {
  postAlerts: oc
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
    .output(AlertInfoSchema),
  postAlertsAcknowledgeAll: oc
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
    ),
  postAlertsAcknowledgeMultiple: oc
    .route({
      method: 'POST',
      path: '/alerts/acknowledgeMultiple',
      tags: ['Alerts'],
      summary: 'Acknowlegde multiple alerts',
      description: 'This method confirms all alerts provided.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(ChangeAlertStatusMultipleInfoSchema),
  postAlertsCloseAll: oc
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
    ),
  postAlertsCloseMultiple: oc
    .route({
      method: 'POST',
      path: '/alerts/closeMultiple',
      tags: ['Alerts'],
      summary: 'Close multiple alerts',
      description: 'This method closes all alerts provided.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(ChangeAlertStatusMultipleInfoSchema),
  postAlertsPaged: oc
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
    .output(OverviewAlertPagedResultsPublicSchema),
  getAlertsReport: oc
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
    .output(AlertReportSchema),
  postAlertsUndoAcknowledgeMultiple: oc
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
    .input(ChangeAlertStatusMultipleInfoSchema),
  postAlertsUndoCloseMultiple: oc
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
    .input(ChangeAlertStatusMultipleInfoSchema),
  getAlertsAlertId: oc
    .route({
      method: 'GET',
      path: '/alerts/{alertId}',
      tags: ['Alerts'],
      summary: 'Get Alert',
      description: 'Gets an alert by id.',
      successDescription: 'Success',
    })
    .input(type({ alertId: type('string') }))
    .output(AlertInfoSchema),
  postAlertsAlertIdAcknowledge: oc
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
    .output(AlertInfoSchema),
  postAlertsAlertIdAnnotate: oc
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
    .output(AlertAnnotationInfoSchema),
  getAlertsAlertIdAnnotations: oc
    .route({
      method: 'GET',
      path: '/alerts/{alertId}/annotations',
      tags: ['Alerts'],
      summary: 'Get annotations of an alert',
      description: 'Get annotations of an alert by id.',
      successDescription: 'Success',
    })
    .input(type({ alertId: type('string') }))
    .output(type(AlertAnnotationInfoSchema).array()),
  getAlertsAlertIdAttachments: oc
    .route({
      method: 'GET',
      path: '/alerts/{alertId}/attachments',
      tags: ['Alerts'],
      summary: 'Get attachments of an alert',
      description: 'Get attachments of an alert by id.',
      successDescription: 'Success',
    })
    .input(type({ alertId: type('string') }))
    .output(type(AlertAttachmentInfoSchema).array()),
  getAlertsAlertIdAttachmentsAttachmentId: oc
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
    .output(type('File')),
  postAlertsAlertIdClose: oc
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
    .output(AlertInfoSchema),
  getAlertsAlertIdNotifications: oc
    .route({
      method: 'GET',
      path: '/alerts/{alertId}/notifications',
      tags: ['Alerts'],
      summary: 'Get alert notifications',
      description: 'Get notifications of all users by alert id.',
      successDescription: 'Success',
    })
    .input(type({ alertId: type('string') }))
    .output(type(AlertNotificationInfoSchema).array()),
  getAlertsAlertIdOverview: oc
    .route({
      method: 'GET',
      path: '/alerts/{alertId}/overview',
      tags: ['Alerts'],
      summary: 'Get an overview alert.',
      description: 'Get overview alert by id.',
      successDescription: 'Returns alert with all information attached.',
    })
    .input(type({ alertId: type('string') }))
    .output(OverviewAlertSchema),
  postAlertsAlertIdUndoAcknowledge: oc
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
    .output(OverviewAlertSchema),
  postAlertsAlertIdUndoClose: oc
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
    .output(OverviewAlertSchema),
  getCategoriesImages: oc
    .route({
      method: 'GET',
      path: '/categories/images',
      tags: ['Categories'],
      summary:
        'Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg',
      successDescription: 'Returns the alert categories.',
    })
    .output(type('string[]')),
  getCategoriesTeamId: oc
    .route({
      method: 'GET',
      path: '/categories/{teamId}',
      tags: ['Categories'],
      summary: 'Get all categories',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7',
      successDescription: 'Returns the category infos',
    })
    .input(type({ teamId: type('string') }))
    .output(type(CategoryInfoSchema).array()),
  postCategoriesTeamId: oc
    .route({
      method: 'POST',
      path: '/categories/{teamId}',
      tags: ['Categories'],
      summary: 'Create a new category',
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7\r\n    {\r\n        "name": "Water",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "Any",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            }\r\n        ]\r\n    }',
      successStatus: 201,
      successDescription: 'Returns the newly created category',
    })
    .input(
      type({
        teamId: type('string'),
        'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
        'color?': type('string | null'),
        'id?': type('string | null'),
        'imageName?': type('string | null'),
        'isDefault?': type('boolean'),
        'keywordMatching?': KeywordMatchingTypeSchema,
        'keywords?': type('string[] | null'),
        'lastMatch?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string | null'),
        'options?': CategoryInfoOptionsSchema,
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CategoryInfoSchema),
  getCategoriesTeamIdMetrics: oc
    .route({
      method: 'GET',
      path: '/categories/{teamId}/metrics',
      tags: ['Categories'],
      summary: 'Get metrics for all categories',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/metrics',
      successDescription: 'Returns a list of category metrics',
    })
    .input(type({ teamId: type('string') }))
    .output(type(CategoryMetricsSchema).array()),
  getCategoriesTeamIdCategoryId: oc
    .route({
      method: 'GET',
      path: '/categories/{teamId}/{categoryId}',
      tags: ['Categories'],
      summary: 'Get a specific category',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      successDescription: 'Returns the category details',
    })
    .input(type({ teamId: type('string'), categoryId: type('string') }))
    .output(CategoryInfoSchema),
  putCategoriesTeamIdCategoryId: oc
    .route({
      method: 'PUT',
      path: '/categories/{teamId}/{categoryId}',
      tags: ['Categories'],
      summary: 'Update an existing category',
      description:
        'Sample Request:\r\n            \r\n    PUT /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e\r\n    {\r\n        "name": "Water-Updated",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "All",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            },\r\n            {\r\n                "value": "Wet"\r\n            }\r\n        ]\r\n    }',
      successDescription: 'Returns the updated category',
    })
    .input(
      type({
        teamId: type('string'),
        categoryId: type('string'),
        'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
        'color?': type('string | null'),
        'id?': type('string | null'),
        'imageName?': type('string | null'),
        'isDefault?': type('boolean'),
        'keywordMatching?': KeywordMatchingTypeSchema,
        'keywords?': type('string[] | null'),
        'lastMatch?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string | null'),
        'options?': CategoryInfoOptionsSchema,
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CategoryInfoSchema),
  deleteCategoriesTeamIdCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/categories/{teamId}/{categoryId}',
      tags: ['Categories'],
      summary: 'Delete an existing category',
      description:
        'Sample Request:\r\n            \r\n    DELETE /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      successDescription: 'If the delete operation was successful',
    })
    .input(type({ teamId: type('string'), categoryId: type('string') })),
  getCategoriesTeamIdCategoryIdMetrics: oc
    .route({
      method: 'GET',
      path: '/categories/{teamId}/{categoryId}/metrics',
      tags: ['Categories'],
      summary: 'Get metrics for a specific category',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/metrics',
      successDescription: 'Returns the category metrics',
    })
    .input(type({ teamId: type('string'), categoryId: type('string') }))
    .output(CategoryMetricsSchema),
  getCategoriesTeamIdCategoryIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/categories/{teamId}/{categoryId}/subscriptions',
      tags: ['Categories'],
      summary: 'Get category subscriptions',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      successDescription: 'Returns the category subscriptions',
    })
    .input(type({ teamId: type('string'), categoryId: type('string') }))
    .output(type(CategorySubscriptionInfoSchema).array()),
  postCategoriesTeamIdCategoryIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/categories/{teamId}/{categoryId}/subscriptions',
      tags: ['Categories'],
      summary: 'Set category subscriptions',
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      successDescription: 'Returns the updated category subscriptions',
    })
    .input(type({ teamId: type('string'), categoryId: type('string') }))
    .output(type(CategorySubscriptionInfoSchema).array()),
  postEventsPaged: oc
    .route({
      method: 'POST',
      path: '/events/paged',
      tags: ['Events'],
      summary: 'Get overview event paged.',
      description:
        'Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.',
      successDescription:
        'Returns paged result with found events and continuation token, if database holds more events.',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'continuationToken?': PagedResultsPublicContinuationTokenSchema,
        'eventStatusCode?': EventStatusCodesSchema,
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
        'teamId?': type('string | null'),
        'textToSearch?': type('string | null'),
      }),
    )
    .output(OverviewEventPagedResultsPublicSchema),
  getEventsEventIdOverview: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}/overview',
      tags: ['Events'],
      summary: 'Get overview event',
      description: 'Get overview event by id.',
      successDescription: 'Returns overview event with specific id.',
    })
    .input(type({ eventId: type('string') }))
    .output(OverviewEventSchema),
  getEventsEventIdParameters: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}/parameters',
      tags: ['Events'],
      summary: 'Get event parameters',
      description: 'Get parameters of an event by id.',
      successDescription: 'Success',
    })
    .input(type({ eventId: type('string') }))
    .output(type(EventParameterInfoSchema).array()),
  getPrepaidBalance: oc
    .route({
      method: 'GET',
      path: '/prepaid/balance',
      tags: ['Prepaid'],
      summary: "Get your subscription's current prepaid balance.",
      successDescription: 'Success',
    })
    .output(PrepaidBalanceInfoSchema),
  getPrepaidSettings: oc
    .route({
      method: 'GET',
      path: '/prepaid/settings',
      tags: ['Prepaid'],
      summary: "Get your subscription's current prepaid settings.",
      successDescription: 'Success',
    })
    .output(PrepaidSettingsInfoSchema),
  putPrepaidSettings: oc
    .route({
      method: 'PUT',
      path: '/prepaid/settings',
      tags: ['Prepaid'],
      summary: "Update your subscription's current prepaid settings.",
      successDescription: 'Success',
    })
    .input(PrepaidSettingsInfoSchema)
    .output(PrepaidSettingsInfoSchema),
  getPrepaidTransactions: oc
    .route({
      method: 'GET',
      path: '/prepaid/transactions',
      tags: ['Prepaid'],
      summary: "Get your subscription's prepaid transactions.",
      successDescription: 'Success',
    })
    .output(type(PrepaidTransactionInfoSchema).array()),
  getScriptsInstances: oc
    .route({
      method: 'GET',
      path: '/scripts/instances',
      tags: ['Scripts'],
      summary: 'Returns all script instances of the SIGNL4 team',
      description: 'Returns all script instances in the subscription.',
      successDescription: 'Success',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(type(ScriptInstanceDetailsSchema).array()),
  postScriptsInstances: oc
    .route({
      method: 'POST',
      path: '/scripts/instances',
      tags: ['Scripts'],
      summary: 'Creates a new script instance in the in the SIGNL4 team.',
      description: 'Creates a new script instance of the script specified in the request body.',
      successDescription: 'Existing script instance was updated as specified in body.',
    })
    .input(ScriptInstanceDetailsSchema)
    .output(ScriptInstanceDetailsSchema),
  getScriptsInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/scripts/instances/{instanceId}',
      tags: ['Scripts'],
      summary:
        'Returns all information about a given script instance which includes its runtime status.',
      description: 'Gets the script instance specified by the passed instance id.',
      successDescription: 'Success',
    })
    .input(type({ instanceId: type('string') }))
    .output(ScriptInstanceDetailsSchema),
  putScriptsInstancesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/scripts/instances/{instanceId}',
      tags: ['Scripts'],
      summary:
        'Updates a given script instance, typically used for updating the configuration of a script.',
      description: 'Updates the specified script instance.',
      successDescription: 'Success',
    })
    .input(
      type({
        instanceId: type('string'),
        'config?': type('unknown | null'),
        'customScriptDescription?': type('string | null'),
        'customScriptName?': type('string | null'),
        'enabled?': type('boolean'),
        'eventPattern?': type('unknown | null'),
        'lastModified?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'runtimeInformation?': ScriptInstanceInfoRuntimeInformationModelSchema,
        'scriptId?': type('string | null'),
        'scriptName?': type('string | null'),
        'subscriptionId?': type('string | null'),
        'teamId?': type('string | null'),
      }),
    )
    .output(ScriptInstanceDetailsSchema),
  deleteScriptsInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/scripts/instances/{instanceId}',
      tags: ['Scripts'],
      summary: 'Deletes a script instance.',
      description: 'Gets the script instance specified by the passed instance id.',
      successDescription: 'Success',
    })
    .input(type({ instanceId: type('string') })),
  putScriptsInstancesInstanceIdData: oc
    .route({
      method: 'PUT',
      path: '/scripts/instances/{instanceId}/data',
      tags: ['Scripts'],
      summary: 'Updates custom data of a given script instance which includes its display name.',
      description: 'Updates the specified script instance.',
      successDescription: 'Success',
    })
    .input(
      type({
        instanceId: type('string'),
        'customScriptDescription?': type('string | null'),
        'customScriptName?': type('string | null'),
        'scriptId?': type('string | null'),
      }),
    )
    .output(ScriptInstanceDetailsSchema),
  postScriptsInstancesInstanceIdDisable: oc
    .route({
      method: 'POST',
      path: '/scripts/instances/{instanceId}/disable',
      tags: ['Scripts'],
      summary: 'Disables a given script instance.',
      successDescription: 'Success',
    })
    .input(type({ instanceId: type('string') }))
    .output(ScriptInstanceDetailsSchema),
  postScriptsInstancesInstanceIdEnable: oc
    .route({
      method: 'POST',
      path: '/scripts/instances/{instanceId}/enable',
      tags: ['Scripts'],
      summary: 'Enables a script instance.',
      successDescription: 'Success',
    })
    .input(type({ instanceId: type('string') }))
    .output(ScriptInstanceDetailsSchema),
  getScriptsInventory: oc
    .route({
      method: 'GET',
      path: '/scripts/inventory',
      tags: ['Scripts'],
      summary:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      description:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      successDescription: 'Success',
    })
    .output(type(InventoryScriptInfoSchema).array()),
  getScriptsInventoryParsed: oc
    .route({
      method: 'GET',
      path: '/scripts/inventory/parsed',
      tags: ['Scripts'],
      summary: 'Returns all inventory scripts.',
      successDescription: 'Success',
    })
    .input(type({ 'language?': type('string') }))
    .output(type(InventoryScriptInfoSchema).array()),
  getScriptsInventoryParsedScriptId: oc
    .route({
      method: 'GET',
      path: '/scripts/inventory/parsed/{scriptId}',
      tags: ['Scripts'],
      summary: 'Returns an inventory script by its id.',
      description: 'Gets the script specified by the passed script id.',
      successDescription: 'Success',
    })
    .input(type({ scriptId: type('string'), 'language?': type('string') }))
    .output(ScriptInstanceDetailsSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['Subscriptions'],
      summary: 'Get infos of all available/managed subscriptions.',
      successDescription: 'Success',
    })
    .output(type(SubscriptionInfoSchema).array()),
  getSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Get infos of a specific subscription.',
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(SubscriptionInfoSchema),
  getSubscriptionsSubscriptionIdChannelPrices: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/channelPrices',
      tags: ['Subscriptions'],
      summary: "Returns the subscription's channel price information.",
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(ChannelPriceInfoSchema),
  getSubscriptionsSubscriptionIdFeatures: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/features',
      tags: ['Subscriptions'],
      summary: 'Returns the features of a specified subscription.',
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(type(SubscriptionFeatureSchema).array()),
  getSubscriptionsSubscriptionIdPrepaidBalance: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/prepaidBalance',
      tags: ['Prepaid'],
      summary: "Get a subscription's current prepaid balance.",
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(PrepaidBalanceInfoSchema),
  getSubscriptionsSubscriptionIdPrepaidSettings: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/prepaidSettings',
      tags: ['Prepaid'],
      summary: "Get a subscription's current prepaid settings.",
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(PrepaidSettingsInfoSchema),
  putSubscriptionsSubscriptionIdPrepaidSettings: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{subscriptionId}/prepaidSettings',
      tags: ['Prepaid'],
      summary: "Update a subscription's current prepaid settings.",
      successDescription: 'Success',
    })
    .input(
      type({
        subscriptionId: type('string'),
        'topUpAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'topUpEnabled?': type('boolean'),
        'topUpLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(PrepaidSettingsInfoSchema),
  getSubscriptionsSubscriptionIdPrepaidTransactions: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/prepaidTransactions',
      tags: ['Prepaid'],
      summary: "Get a subscription's prepaid transactions.",
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(type(PrepaidTransactionInfoSchema).array()),
  putSubscriptionsSubscriptionIdProfile: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{subscriptionId}/profile',
      tags: ['Subscriptions'],
      summary: 'Updates a subscriptions profile.',
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string'), 'name?': type('string | null') }))
    .output(SubscriptionInfoSchema),
  getSubscriptionsSubscriptionIdTeams: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/teams',
      tags: ['Teams'],
      summary: 'Get infos for all teams of the subscription.',
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(type(TeamInfoSchema).array()),
  getSubscriptionsSubscriptionIdUserLicenses: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/userLicenses',
      tags: ['Subscriptions'],
      summary: "Gets a subscription's user licenses.",
      successDescription: 'Success',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(UserLicenseInfoSchema),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['Teams'],
      summary: 'Get infos of all teams.',
      successDescription: 'Success',
    })
    .output(type(TeamInfoSchema).array()),
  getTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}',
      tags: ['Teams'],
      summary: 'Gets infos of a specific team.',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(TeamInfoSchema),
  getTeamsTeamIdAlertReports: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/alertReports',
      tags: ['Teams'],
      summary: 'Get information about downloadable alert reports',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(type(AlertAuditReportFileInfoSchema).array()),
  getTeamsTeamIdAlertReportsFileName: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/alertReports/{fileName}',
      tags: ['Teams'],
      summary: 'Returns Alert Report',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string'), fileName: type('string') }))
    .output(type('File')),
  getTeamsTeamIdAlertSettings: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/alertSettings',
      tags: ['Teams'],
      summary: 'Gets alert settings of a specific team.',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(AlertSettingsSchema),
  postTeamsTeamIdAlertSettings: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/alertSettings',
      tags: ['Teams'],
      summary: 'Sets alert settings of a specific team.',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'filterAction?': AlertFilterActionsSchema,
        'filterMode?': AlertFilterModesSchema,
        'optOutMode?': TeamCategoryOptOutModesSchema,
        'persistentNotificicationMode?': PersistentNotificationModesSchema,
        'responseMode?': AlertResponseModesSchema,
        'responseTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AlertSettingsSchema),
  getTeamsTeamIdDutyReports: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/dutyReports',
      tags: ['Duties'],
      summary: 'Get Information about downloadable reports',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(type(DutyAuditReportFileInfoSchema).array()),
  getTeamsTeamIdDutyReportsFileName: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/dutyReports/{fileName}',
      tags: ['Duties'],
      summary: 'Download duty report with a specific fileName',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string'), fileName: type('string') }))
    .output(type('File')),
  getTeamsTeamIdDutysummary: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/dutysummary',
      tags: ['Duties'],
      summary: 'Get duty assistant info for a team',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'lastTwoDuties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TeamDutySummaryInfoSchema),
  getTeamsTeamIdEventSources: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/eventSources',
      tags: ['Teams'],
      summary: 'Gets event sources of a specific team.',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(type(EventSourceEndpointInfoSchema).array()),
  getTeamsTeamIdMemberships: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/memberships',
      tags: ['TeamsMemberships'],
      summary: 'Get all invites of a team.',
      successDescription: 'User invitations are returned.',
    })
    .input(type({ teamId: type('string') }))
    .output(type(InvitedUserInfoSchema).array()),
  postTeamsTeamIdMemberships: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/memberships',
      tags: ['TeamsMemberships'],
      summary: 'Invite users to a team',
      successDescription: 'User invitation results are returned.',
    })
    .input(
      type({
        teamId: type('string'),
        'inviterId?': type('string | null'),
        'invites?': type(type(UserInviteSchema).array()).or('null'),
      }),
    )
    .output(type(UserInvitationResultSchema).array()),
  postTeamsTeamIdMembershipsResendInviteMail: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/memberships/resendInviteMail',
      tags: ['TeamsMemberships'],
      summary: 'Sends invite email again if an invite exists',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'inviterId?': type('string | null'),
        'userMail?': type('string | null'),
      }),
    )
    .output(type('string')),
  putTeamsTeamIdMembershipsUserId: oc
    .route({
      method: 'PUT',
      path: '/teams/{teamId}/memberships/{userId}',
      tags: ['TeamsMemberships'],
      summary: "Update user's team membership.",
      description:
        "Updates the user's team membership. You can move the user to another team within the subscription\r\nand/or change the user's role.",
      successDescription: 'User was successfully updated.',
    })
    .input(
      type({
        teamId: type('string'),
        userId: type('string'),
        'requesterUserId?': type('string'),
        'isValid?': type('boolean'),
        'roleId?': type('string | null'),
      }),
    )
    .output(UserInfoSchema),
  deleteTeamsTeamIdMembershipsUserId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{teamId}/memberships/{userId}',
      tags: ['TeamsMemberships'],
      summary:
        'Removes a user or invitation from a team, and may delete the user if he is not in any team.',
      successDescription: 'Success message',
    })
    .input(
      type({ teamId: type('string'), userId: type('string'), 'requesterUserId?': type('string') }),
    )
    .output(type('string')),
  putTeamsTeamIdProfile: oc
    .route({
      method: 'PUT',
      path: '/teams/{teamId}/profile',
      tags: ['Teams'],
      summary: 'Updates team profile of a team',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string'), 'name?': type('string | null') }))
    .output(TeamInfoSchema),
  getTeamsTeamIdSchedules: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/schedules',
      tags: ['Duties'],
      summary: 'Returns information about all duties that belong to the team.',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'UserId?': type('string'),
        'MinDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(ScheduleInfoSchema).array()),
  postTeamsTeamIdSchedules: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/schedules',
      tags: ['Duties'],
      summary: 'Create/Update given duty schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': type('string | null'),
        'options?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': type('string | null'),
      }),
    )
    .output(ScheduleInfoSchema),
  postTeamsTeamIdSchedulesDeleteRange: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/schedules/deleteRange',
      tags: ['Duties'],
      summary: 'Delete duty schedules in range',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ScheduleInfoSchema).array()),
  postTeamsTeamIdSchedulesMultiple: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/schedules/multiple',
      tags: ['Duties'],
      summary: 'Save multiple schedules. It is possible to override existing schedules if you wish',
      successDescription: 'Success',
    })
    .input(
      type({
        teamId: type('string'),
        'overrideExisting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ScheduleInfoSchema).array()),
  deleteTeamsTeamIdSchedulesDutyId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{teamId}/schedules/{dutyId}',
      tags: ['Duties'],
      summary: 'Delete a specific duty.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string'), dutyId: type('string') })),
  getTeamsTeamIdSchedulesScheduleId: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/schedules/{scheduleId}',
      tags: ['Duties'],
      summary: 'Returns information of the duty schedule with the specified Id.',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string'), scheduleId: type('string') }))
    .output(ScheduleInfoSchema),
  getTeamsTeamIdSetupProgress: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/setupProgress',
      tags: ['Teams'],
      summary: 'Gets setup progress of a specific team.',
      successDescription: 'Success',
    })
    .input(type({ teamId: type('string') }))
    .output(TeamSetupProgressSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Get all Users',
      description:
        'Returns a list of user objects with details such as their email address and duty information. Only users who\r\nare part of your team will be returned.',
      successDescription: 'User could be successfully identified.',
    })
    .output(type(UserInfoSchema).array()),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Get User by Id',
      description:
        'Returns a user object with details such as his email address and duty information.',
      successDescription: 'User could be successfully identified.',
    })
    .input(type({ userId: type('string') }))
    .output(UserInfoSchema),
  putUsersUserIdChangePassword: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/changePassword',
      tags: ['Users'],
      summary: 'Updates the password of a user',
      successDescription: 'Success',
    })
    .input(
      type({
        userId: type('string'),
        'currentPassword?': type('string | null'),
        'newPassword?': type('string | null'),
      }),
    ),
  postUsersUserIdCheckPermissions: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/checkPermissions',
      tags: ['Users'],
      summary: 'Checks if a user has the provided permission.',
      successDescription: 'Success',
    })
    .input(
      type({
        userId: type('string'),
        'teamId?': type('string'),
        'items?': type('string[] | null'),
      }),
    )
    .output(UserImageSchema),
  getUsersUserIdDutyStatus: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/dutyStatus',
      tags: ['Users'],
      summary: 'Get duty status by user Id',
      description: 'Returns a object with duty information.',
      successDescription: 'Duty successfully loaded.',
    })
    .input(type({ userId: type('string') }))
    .output(UserDutyInfoSchema),
  getUsersUserIdImage: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/image',
      tags: ['Users'],
      successDescription: 'Success',
    })
    .input(
      type({
        userId: type('string'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(UserImageSchema),
  postUsersUserIdImage: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/image',
      tags: ['Users'],
      summary: 'Uploaded a profile image for a specified user.',
      successDescription: 'Success',
    })
    .input(type({ userId: type('string') })),
  putUsersUserIdProfile: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/profile',
      tags: ['Users'],
      summary: 'Updates user profile of an user',
      successDescription: 'Success',
    })
    .input(type({ userId: type('string'), 'name?': type('string | null') }))
    .output(UserInfoSchema),
  postUsersUserIdPunchIn: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/punchIn',
      tags: ['Users'],
      summary: 'Punch User in',
      description: 'The specified user will be punched in to duty.',
      successDescription: 'Success',
    })
    .input(type({ userId: type('string') }))
    .output(UserDutyInfoSchema),
  postUsersUserIdPunchInAsManager: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/punchInAsManager',
      tags: ['Users'],
      summary: 'Punch User in as Manager',
      description: 'The specified user will be punched in to duty as a manager.',
      successDescription: 'Success',
    })
    .input(type({ userId: type('string') }))
    .output(UserDutyInfoSchema),
  postUsersUserIdPunchOut: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/punchOut',
      tags: ['Users'],
      summary: 'Punch User out',
      description: 'The specified user will be punched out from duty.',
      successDescription: 'The user was punched out successfully.',
    })
    .input(type({ userId: type('string') }))
    .output(UserDutyInfoSchema),
  getUsersUserIdSetupProgress: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/setupProgress',
      tags: ['Users'],
      summary: 'Gets setup progress of a specific user.',
      successDescription: 'Success',
    })
    .input(type({ userId: type('string') }))
    .output(UserSetupProgressSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Get Webhooks',
      description: 'Returns a collection of defined outbound webhooks in the system.',
      successDescription:
        'Request was successful and response body contains information about all outbound webhooks in the subscription.',
    })
    .input(type({ 'teamId?': type('string') }))
    .output(type(WebhookInfoSchema).array()),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description:
        'Creates a new outbound webhook that will be notified when certain events occur.',
      successStatus: 201,
      successDescription:
        'Action was successful and response contains the id of the newly created webhook.',
    })
    .input(WebhookBaseInfoSchema)
    .output(type('string')),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Get Webhook by Id',
      description: 'Returns information of the webhook specified by the passed id.',
      successDescription:
        'Request was successful and response body contains information about the requested webhook.',
    })
    .input(type({ webhookId: type('string') }))
    .output(type('string')),
  putWebhooksWebhookId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Update Webhook by Id',
      description: 'Updates the specified webhook.',
      successDescription:
        'Update was successful and response body contains the updated webhook details.',
    })
    .input(
      type({
        webhookId: type('string'),
        'externalAddress?': type('string | null'),
        'name?': type('string | null'),
        'teamId?': type('string | null'),
      }),
    )
    .output(WebhookInfoSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete Webhook by Id',
      description: 'Deletes the specified webhook so that it will no longer be notified.',
      successDescription: 'Webhook was successfully deleted.',
    })
    .input(type({ webhookId: type('string') })),
  postWebhooksWebhookIdDisable: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhookId}/disable',
      tags: ['Webhooks'],
      summary: 'Ability to enable a webHook.',
      successDescription: 'Disable was successful and response body contains the webhook details.',
    })
    .input(type({ webhookId: type('string') }))
    .output(WebhookInfoSchema),
  postWebhooksWebhookIdEnable: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhookId}/enable',
      tags: ['Webhooks'],
      summary: 'Ability to disable a webHook.',
      successDescription: 'Success',
    })
    .input(type({ webhookId: type('string') }))
    .output(WebhookInfoSchema),
}
