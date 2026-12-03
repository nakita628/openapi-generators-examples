import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CommonResponseTypeSchema,
  GETPaymentRunCollectionTypeSchema,
  GETPaymentRunDataArrayResponseSchema,
  GETPaymentRunSummaryResponseSchema,
  GETPaymentRunTypeSchema,
  ListAllSettingsResponseSchema,
  SettingsBatchRequestSchema,
  SettingsBatchResponseSchema,
} from './components'

export const contract = {
  getChargeMetricsDataChargeMetrics: oc
    .route({
      method: 'GET',
      path: '/charge-metrics/data/charge-metrics',
      tags: ['Charge Metrics'],
      summary: 'List charge metrics by time range',
      description:
        'Retrieves key charge metrics about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize charge metrics data incrementally. \n',
    })
    .input(
      v.object({
        fromTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getChargeMetricsDataChargeMetricsDiscountAllocationDetail: oc
    .route({
      method: 'GET',
      path: '/charge-metrics/data/charge-metrics-discount-allocation-detail',
      tags: ['Charge Metrics'],
      summary: 'List discount allocation details by time range',
      description:
        'Retrieves discount allocation details about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize discount allocation details incrementally. \n',
    })
    .input(
      v.object({
        fromTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getEventsEventTriggers: oc
    .route({
      method: 'GET',
      path: '/events/event-triggers',
      tags: ['Event Triggers'],
      summary: 'List event triggers',
    })
    .input(
      v.object({
        baseObject: v.optional(v.string()),
        eventTypeName: v.optional(v.string()),
        active: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    ),
  postEventsEventTriggers: oc.route({
    method: 'POST',
    path: '/events/event-triggers',
    tags: ['Event Triggers'],
    summary: 'Create an event trigger',
    description:
      "When you create an event trigger, you must specify the base object and define the trigger condition.\n\n### Specify the base object\nUse `baseObject` field to specify which object to define a trigger on. You can define an event trigger on any of the following objects:\n\n  * Account\n  * AccountingCode\n  * AccountingPeriod\n  * Amendment\n  * BillingRun\n  * Contact\n  * CreditBalanceAdjustment\n  * CreditMemo\n  * CreditMemoApplication\n  * CreditMemoApplicationItem\n  * CreditMemoItem\n  * DebitMemo\n  * DebitMemoItem\n  * Feature\n  * Invoice\n  * InvoiceAdjustment\n  * InvoiceItem\n  * InvoiceItemAdjustment\n  * JournalEntry\n  * JournalEntryItem\n  * Order\n  * OrderAction\n  * Payment\n  * PaymentApplication\n  * PaymentMethod\n  * PaymentPart\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n  * RatePlan\n  * RatePlanCharge\n  * Refund\n  * RefundApplication\n  * RevenueEvent\n  * RevenueEventItem\n  * RevenueSchedule\n  * RevenueScheduleItem\n  * Subscription\n  * SubscriptionProductFeature\n  * TaxationItem\n  * Usage\n\n#### Tenant level base objects and tenant level event triggers\nZuora identifies the following base objects as the tenant level base objects:\n\n  * AccountingCode\n  * AccountingPeriod\n  * BillingRun\n  * Feature\n  * JournalEntry\n  * JournalEntryItem\n  * Product\n  * ProductFeature\n  * ProductRatePlan\n  * ProductRatePlanCharge\n\nEvent triggers defined on tenant level base objects are tenant level event triggers. Notifications associated with tenant level events are system notifications. \n\n**Note:** Tenant level event triggers and system notifications are only available in the default profile.        \n\n### Define the trigger condition\nThe `condition` field is a [JEXL](http://commons.apache.org/proper/commons-jexl/) expression that specifies when to trigger events. The expression can contain fields from the object that the trigger is defined on.\n\n**Note:** The condition cannot contain fields from [data source](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) objects that are joined to the object that the trigger is defined on.\n\nFor example, the following condition causes an event to be triggered whenever an invoice is posted with an amount greater than 1000:\n\n```changeType == 'UPDATE' && Invoice.Status == 'Posted' && Invoice.Status_old != 'Posted' && Invoice.Amount > 1000```\n\nWhere:\n\n  * `changeType` is a keyword that specifies the type of change that occurred to the Invoice object. For all objects, the supported values of `changeType` are `INSERT`, `UPDATE`,  and `DELETE`.\n  * `Invoice.Status` is the value of the Invoice object's `Status` field after the change occurred.\n  * `Invoice.Status_old` is the value of the Invoice object's `Status` field before the change occurred.\n\nIn the above example, the value of `baseObject` is `Invoice`.\n\n### Limitations \n\nThis event trigger has the following limitations:\n\n* The maximum number of event triggers is 20. If you want to increase the limit, submit a request at [Zuora Global Support](https://support.zuora.com).\n\n* The INSERT change type is not supported on RatePlan base objects.\n\n* The INSERT change type is not supported on SubscriptionProductFeature base objects.\n",
  }),
  getEventsEventTriggersId: oc
    .route({
      method: 'GET',
      path: '/events/event-triggers/{id}',
      tags: ['Event Triggers'],
      summary: 'Retrieve an event trigger',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putEventsEventTriggersId: oc
    .route({
      method: 'PUT',
      path: '/events/event-triggers/{id}',
      tags: ['Event Triggers'],
      summary: 'Update an event trigger',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteEventsEventTriggersId: oc
    .route({
      method: 'DELETE',
      path: '/events/event-triggers/{id}',
      tags: ['Event Triggers'],
      summary: 'Delete an event trigger',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getNotificationsEmailTemplates: oc
    .route({
      method: 'GET',
      path: '/notifications/email-templates',
      tags: ['Notifications'],
      summary: 'List email templates',
      description:
        'Queries email templates.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        eventTypeName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  postNotificationsEmailTemplates: oc.route({
    method: 'POST',
    path: '/notifications/email-templates',
    tags: ['Notifications'],
    summary: 'Create an email template',
    description:
      'Creates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
  }),
  getNotificationsEmailTemplatesId: oc
    .route({
      method: 'GET',
      path: '/notifications/email-templates/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve an email template',
      description:
        'Queries the email template of the specified ID.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putNotificationsEmailTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/notifications/email-templates/{id}',
      tags: ['Notifications'],
      summary: 'Update an email template',
      description:
        'Updates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteNotificationsEmailTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/email-templates/{id}',
      tags: ['Notifications'],
      summary: 'Delete an email template',
      description:
        'Deletes an email template.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteNotificationsHistory: oc
    .route({
      method: 'DELETE',
      path: '/notifications/history',
      tags: ['Notifications'],
      summary: 'Delete notification histories for an account',
      description:
        'Delete all notification histories for the given account. All email and callout notifications for this account will be deleted upon successful operation.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getNotificationsHistoryTasksId: oc
    .route({
      method: 'GET',
      path: '/notifications/history/tasks/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification history deletion task',
      description:
        'Get the notification history deletion task by ID.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getNotificationsNotificationDefinitions: oc
    .route({
      method: 'GET',
      path: '/notifications/notification-definitions',
      tags: ['Notifications'],
      summary: 'List notification definitions',
      description:
        'Queries notification definitions with the specified filters.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        profileId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventTypeName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        emailTemplateId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  postNotificationsNotificationDefinitions: oc.route({
    method: 'POST',
    path: '/notifications/notification-definitions',
    tags: ['Notifications'],
    summary: 'Create a notification definition',
    description:
      'Creates a notification definition. If a filter rule is specified, it will be evaluated to\nsee if the notification definition is qualified to handle the incoming events \nduring runtime. If the notification is qualified, it will send the email and\ninvoke the callout if it has an email template or a callout. See a step-by-step guide for\n[creating a custom notification](https://www.zuora.com/developer/api-guides/#Callout-to-external-system-for-provisioning-or-entitlements)\nin [Zuora API Guides](https://www.zuora.com/developer/api-guides/).\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
  }),
  getNotificationsNotificationDefinitionsId: oc
    .route({
      method: 'GET',
      path: '/notifications/notification-definitions/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification definition',
      description:
        'Queries the notification definition of the given ID.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putNotificationsNotificationDefinitionsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/notification-definitions/{id}',
      tags: ['Notifications'],
      summary: 'Update a notification definition',
      description:
        'Updates a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteNotificationsNotificationDefinitionsId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/notification-definitions/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification definition',
      description:
        'Deletes a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postOauthToken: oc.route({
    method: 'POST',
    path: '/oauth/token',
    tags: ['OAuth'],
    summary: 'Create an OAuth token',
    description:
      'Creates a bearer token that enables an OAuth client to authenticate with the Zuora REST API. The OAuth client must have been created using the Zuora UI. See [Authentication](https://www.zuora.com/developer/api-reference/#section/Authentication) for more information.\n\n**Note:** When using this operation, do not set any authentication headers such as `Authorization`, `apiAccessKeyId`, or `apiSecretAccessKey`.\n\nYou should not use this operation to generate a large number of bearer tokens in a short period of time; each token should be used until it expires. If you receive a 429 Too Many Requests response when using this operation, reduce the frequency of requests. This endpoint is rate limited by IP address. The rate limit is 100 requests per minute.\n',
  }),
  postObjectsBatchDefaultObject: oc
    .route({
      method: 'POST',
      path: '/objects/batch/default/{object}',
      tags: ['Custom Object Records'],
      summary: 'Update or delete custom object records',
      description:
        'Makes a batch update or delete of custom object records.\n## Limitations \n\nThis call has the following limitations:\n* The maximum number of records that you can update by one call is 1,000.\n* The maximum number of records that you can delete by one call is 1,000.\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n      "action": {\n          "type": "update",\n          "records": {\n              "64edb2a5-2796-4e95-9559-846f8636a01b": {\n                  "fieldName__c": null\n            }\n          }\n      }\n  }\n  ```\n',
      successDescription:
        'OK\n\nFor the bacth `delete` action, it indicates the batch records have been successfully deleted.\n\nFor the batch `update` action, it indicates that the batch records have been partially or completely updated.\n\n* If the `allowPartialSuccess` flag is set to `false`, the 200 response indicates that all object records have been successfully updated.\n* If the `allowPartialSuccess` flag is set to `true`, the 200 response indicates that some records might not be succesffully updated and the error information might be contained in the response body.\n',
    })
    .input(v.object({ object: v.string() })),
  getObjectsDefinitionsDefault: oc
    .route({
      method: 'GET',
      path: '/objects/definitions/default',
      tags: ['Custom Object Definitions'],
      summary: 'List custom object definitions',
      description:
        'Get all custom objects definitions for a given tenant. If you want to copy all the existing custom objects from an old tenant to a new tenant, you can call this operation in your old tenant and then use its response directly as the request of the [Create custom object definitions](https://www.zuora.com/developer/api-reference/#operation/POST_CustomObjectDefinitions) call in the new tenant to import all the custom objects from the old tenant.\n',
    })
    .input(v.object({ select: v.optional(v.literal('type')) })),
  postObjectsDefinitionsDefault: oc.route({
    method: 'POST',
    path: '/objects/definitions/default',
    tags: ['Custom Object Definitions'],
    summary: 'Create custom object definitions',
    description:
      'You can post custom object definitions with the request body schema described below. \n\nThis operation also allows you to use the [List custom object definitions](https://www.zuora.com/developer/api-reference/#operation/GET_AllCustomObjectDefinitionsInNamespace) response schema as its request schema. If you want to copy all the existing custom objects from an old tenant to a new tenant, you can make a [List custom object definitions](https://www.zuora.com/developer/api-reference/#operation/GET_AllCustomObjectDefinitionsInNamespace) call in your old tenant and then use its response directly as the request of this operation in the new tenant to import all the custom objects from the old tenant.\n\nThe `label` field is the UI label of the custom object. The `object` field contains the API Name of the custom object.\n\n## Limitations \n\nThis custom object definition has the following limitations:\n\n* The maximum number of characters for the Custom Object API Name (`object`) is 64.\n* The maximum number of characters for the Custom Object Label (`label`) is\t64.\n* The maximum number of characters for the Custom Object Description 250.\n* The maximum number of custom fields in an custom object\tis 50.\n* The maximum number of characters for the custom field API name is\t64.\n* The maximum number of characters for the custom field label (`label`) is\t64.\n* The maximum number of characters for the custom field Description\tis 250.\n* The maximum number of picklist options is 250.\n* The default maximum number of characters for the Text field is 512. You can configure the max length up to 4,096 characters when creating or updating the custom object definition via API.\n',
  }),
  getObjectsDefinitionsDefaultObject: oc
    .route({
      method: 'GET',
      path: '/objects/definitions/default/{object}',
      tags: ['Custom Object Definitions'],
      summary: 'Retrieve a custom object definition',
      description: 'Retrieves the custom object definition by type for the given tenant.\n',
    })
    .input(v.object({ object: v.string() })),
  deleteObjectsDefinitionsDefaultObject: oc
    .route({
      method: 'DELETE',
      path: '/objects/definitions/default/{object}',
      tags: ['Custom Object Definitions'],
      summary: 'Delete a custom object definition',
      description:
        'Deletes the custom object definition for the provided type.\n\n**Note:** A custom object definition can only be deleted if no record of this custom object type exists.\n',
    })
    .input(v.object({ object: v.string() })),
  getObjectsJobs: oc
    .route({
      method: 'GET',
      path: '/objects/jobs',
      tags: ['Custom Object Jobs'],
      summary: 'List all custom object bulk jobs',
      description: 'Lists all custom object bulk jobs submitted by your tenant.\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
  postObjectsJobs: oc.route({
    method: 'POST',
    path: '/objects/jobs',
    tags: ['Custom Object Jobs'],
    summary: 'Submit a custom object bulk job',
    description:
      'Submits a bulk job request for a bulk operation on the specified custom object records. A succcessful call returns a newly created bulk job. The job ID can be used to poll the job status or upload the CSV file if it is a `create` job.\n\n## Limits\nThis custom object bulk jobs have the following limits:\n* The concurrent bulk job limit per tenant is 5. Bulk jobs in `open`, `pending`, or `in_progress` status are counted towards the concurrent bulk job limit.\n* The bulk job execuation order is not guaranteed, which means the bulk job that you submit ealier may be executed later.  \n* Only the users that have the "Delete Custom Objects" permission can create a `delete` bulk job. Only the users that have the "Edit Custom Objects" permission can create a `create` bulk job. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
  }),
  getObjectsJobsId: oc
    .route({
      method: 'GET',
      path: '/objects/jobs/{id}',
      tags: ['Custom Object Jobs'],
      summary: 'Retrieve a custom object bulk job',
      description:
        'Retrieves the custom object bulk job details by job ID.\n\nOnly the users that have the "View Custom Objects" permission can retrieve custom object bulk jobs. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getObjectsJobsIdErrors: oc
    .route({
      method: 'GET',
      path: '/objects/jobs/{id}/errors',
      tags: ['Custom Object Jobs'],
      summary: 'List all errors for a custom object bulk job',
      description: 'Lists all errors for a custom object bulk job.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postObjectsJobsIdFiles: oc
    .route({
      method: 'POST',
      path: '/objects/jobs/{id}/files',
      tags: ['Custom Object Jobs'],
      summary: 'Upload a file for a custom object bulk job',
      description:
        'Uploads a file to a create custom object bulk job. Only one file is allowed per job. The job must be in `pending` status when you upload the file to it. The job will start creating records once the upload is finished.\n\nOnly the users that have the "Edit Custom Objects" permission can upload files to custom object bulk jobs. See [Platform Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/h_Platform_Roles#Platform_Permissions) for more information.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postObjectsMigrations: oc.route({
    method: 'POST',
    path: '/objects/migrations',
    tags: ['Custom Object Definitions'],
    summary: 'Update a custom object definition',
    description:
      'Updates a custom object definition by posting migration resource to initiate the migration of definitions.\n\n## Limitations \n\nUpdating custom field definition has the following limitations:\n\n* You can only have one action per update request.\n* You cannot delete fields from custom objects that contain records.\n* You can only add required fields to custom objects with no records.\n* You can change optional fields to required only on the custom objects with no records. \n',
  }),
  getObjectsRecordsDefaultObject: oc
    .route({
      method: 'GET',
      path: '/objects/records/default/{object}',
      tags: ['Custom Object Records'],
      summary: 'List records for a custom object',
      description:
        'Lists all object records of the given type. You can also use the `q` query parameter to filter the output records.\n\n## Limitations \n\nThis call has the following limitations:\n* When a record is created, there will be a delay before it is available for search. For example, if you create 5 records and perform a query that these 5 records satisfy the query conditions, there will be a delay between when the 5 records are created, and when all the 5 records can be returned in the query result.\n',
    })
    .input(
      v.object({
        object: v.string(),
        q: v.optional(v.string()),
        ids: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
  postObjectsRecordsDefaultObject: oc
    .route({
      method: 'POST',
      path: '/objects/records/default/{object}',
      tags: ['Custom Object Records'],
      summary: 'Create custom object records',
      description:
        'Creates custom object records with the given type. \n\nUpon creating records of a custom object type, the 200 response contains a list of records that have been successfully processed and stored.\n\n\n## Limitations \n\nThis call has the following limitations:\n* The maximum number of records that you can create by one call is 1,000.\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
      successDescription:
        'OK\n\nThe 200 response indicates that the records have been partially or completely created.\n\n* If the `allowPartialSuccess` flag is set to `false`, the 200 response indicates that all object records have been successfully created.\n* If the `allowPartialSuccess` flag is set to `true`, the 200 response indicates that some records might not be succesffully created and the error information might be contained in the response body.\n',
    })
    .input(v.object({ object: v.string() })),
  getObjectsRecordsDefaultObjectId: oc
    .route({
      method: 'GET',
      path: '/objects/records/default/{object}/{id}',
      tags: ['Custom Object Records'],
      summary: 'Retrieve a custom object record',
      description: 'Retrieves a record of a given type by ID.\n',
    })
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putObjectsRecordsDefaultObjectId: oc
    .route({
      method: 'PUT',
      path: '/objects/records/default/{object}/{id}',
      tags: ['Custom Object Records'],
      summary: 'Update a custom object record',
      description:
        'Updates a record of the given type and ID.\n\n## Limitations \n\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
    })
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteObjectsRecordsDefaultObjectId: oc
    .route({
      method: 'DELETE',
      path: '/objects/records/default/{object}/{id}',
      tags: ['Custom Object Records'],
      summary: 'Delete a custom object record',
      description:
        'Deletes a custom object record of the given type and ID.\n\nNote that 200 response will be returned under either of the following conditions:\n* The record is identified and successfully deleted\n* The record could not be found\n\nNote that the record is deleted immediately and, therefore, will not be retained upon successful deletion.\n',
    })
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchObjectsRecordsDefaultObjectId: oc
    .route({
      method: 'PATCH',
      path: '/objects/records/default/{object}/{id}',
      tags: ['Custom Object Records'],
      summary: 'Partially update a custom object record',
      description:
        'Updates one or many fields of a custom object record. Patch update uses JSON Merge Patch as specified in [RFC 7386](https://tools.ietf.org/html/rfc7386).\n\n## Limitations \n\n* The storage of empty strings in records is not supported.\n* Null values must be formatted as the following example: \n  ```\n  {\n    "records": [\n      {\n        "fieldName__c": null\n      }\n    ]\n  }\n  ```\n',
    })
    .input(
      v.object({
        object: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getQueryJobs: oc
    .route({
      method: 'GET',
      path: '/query/jobs',
      tags: ['Data Queries'],
      summary: 'List data query jobs',
      description:
        'Returns a list of [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) jobs that have been created in your Zuora tenant. You can filter the list by status.\n\nIf you are an administrator, you can retrieve all the query jobs in your tenant. Otherwise, you can only retrieve your own query jobs.\n',
    })
    .input(
      v.object({
        queryStatus: v.optional(
          v.picklist(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  postQueryJobs: oc.route({
    method: 'POST',
    path: '/query/jobs',
    tags: ['Data Queries'],
    summary: 'Submit a data query',
    description:
      'Submits a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) to be performed by Zuora and creates a query job. You can use [Retrieve a data query job](#operation/GET_DataQueryJob) to track the status of the query job and obtain the URL of the query results.\n',
  }),
  getQueryJobsJobId: oc
    .route({
      method: 'GET',
      path: '/query/jobs/{job-id}',
      tags: ['Data Queries'],
      summary: 'Retrieve a data query job',
      description:
        'Retrieves a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job. You can use this operation to track the status of the query job and obtain the URL of the query results.\n\nIf you are an administrator, you can retrieve every query job in your tenant. \n\nIf you are a non-admin user and try to retrieve a query job that you are not the owner of, you will get a 403 response indicating that you are forbidden from viewing this job. As a non-admin user, you can only retrieve your own query job.\n',
    })
    .input(
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    ),
  deleteQueryJobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/query/jobs/{job-id}',
      tags: ['Data Queries'],
      summary: 'Cancel a data query job',
      description:
        'Cancels a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job, which prevents Zuora from performing the query. This operation is only applicable if the status of the query job is `accepted` or `in_progress`.\n',
    })
    .input(
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(64),
        ),
      }),
    ),
  postSettingsBatchRequests: oc
    .route({
      method: 'POST',
      path: '/settings/batch-requests',
      tags: ['Settings'],
      summary: 'Submit settings requests',
      description:
        'Submit a batch of settings requests by this single API operation.\n\nBy default, one batch settings request can contain a maximum of 100 single operation requests, including: \n* All the single requests in the process batch settings request.\n* All the children requests of the single requests.\n\nThis maximum value is configurable.\n',
    })
    .input(SettingsBatchRequestSchema)
    .output(SettingsBatchResponseSchema),
  getSettingsListing: oc
    .route({
      method: 'GET',
      path: '/settings/listing',
      tags: ['Settings'],
      summary: 'List all settings',
      description:
        'Get a list of all available settings in your tenant. \n\nThe response message is by default in JSON format. If you want to receive all the availabe settings in csv format, include `Accept` in the header parameters and set it to `application/csv`.\n            \nSee a [200 response sample in JSON format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.json).\n\nSee a [200 response sample in CSV format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.csv).\n\nYou can find a specific operate of an available setting item in your tenant from the 200 response body of this call. See the following tutorials of Settings API for how to operate on a specifc setting item.\n\n * Billing Rules:\n   * [Get a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AA_Get_a_specific_setting_-_Billing_Rules)\n   * [Update a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AB_Update_a_specific_setting_-_Billing_Rules)\n * Age Buckets:\n   * [Get Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Age_Buckets)\n   * [Update Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Update_Age_Buckets)\n * Invoice Templates:\n   * [Get a specific Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Invoice_Template)\n   * [Get all Invoice Templates](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Invoice_Templates)\n   * [Create a new Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Invoice_Template)\n * Communications Profiles:\n   * [Get all Communication Profiles](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Communication_Profiles)\n   * [Create a new Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Communication_Profile)\n   * [Modify a Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Modify_a_Communication_Profile)\n   * [Get all Notifications under a particular Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Notifications_under_a_particular_Communication_Profile)\n * Chart of Accounts:\n   * [Get Chart of Accounts](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Chart_of_Accounts)\n   * [Add a new Chart of Account](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Add_a_new_Chart_of_Account)\n * Quote Templates:\n   * [Get all Quote Templates](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_all_Quote_Templates)\n   * [Get a specific Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Quote_Template)\n   * [Create a new Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Quote_Template)\n * Custom Fields:\n   * [View all custom fields](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_all_custom_fields)\n   * [View custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_custom_fields_of_a_specific_object)\n   * [Update custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Update_custom_fields_of_a_specific_object)\n',
    })
    .output(ListAllSettingsResponseSchema),
  getV1AccountingCodes: oc
    .route({
      method: 'GET',
      path: '/v1/accounting-codes',
      tags: ['Accounting Codes'],
      summary: 'List all accounting codes',
      description:
        'This reference describes how to query all accounting codes in your chart of accounts through the REST API.',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
      }),
    ),
  postV1AccountingCodes: oc.route({
    method: 'POST',
    path: '/v1/accounting-codes',
    tags: ['Accounting Codes'],
    summary: 'Create an accounting code',
    description:
      'This reference describes how to create a new accounting code through the REST API. \nThe accounting code will be active as soon as it has been created.\n\n## Prerequisites\n  If you have Zuora Finance enabled on your tenant, you must have the  Configure Accounting Codes permission. \n',
  }),
  getV1AccountingCodesAcId: oc
    .route({
      method: 'GET',
      path: '/v1/accounting-codes/{ac-id}',
      tags: ['Accounting Codes'],
      summary: 'Retrieve an accounting code',
      description: 'This reference describes how to query an accounting code through the REST API.',
    })
    .input(v.object({ 'ac-id': v.string() })),
  putV1AccountingCodesAcId: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-codes/{ac-id}',
      tags: ['Accounting Codes'],
      summary: 'Update an accounting code',
      description:
        'This reference describes how to update an existing accounting code through the REST API.\n## Prerequisites\n  If you have Zuora Finance enabled on your tenant, you must have the  Manage Accounting Code permission. \n## Limitations\nYou can only update accounting codes that are not already associated with any transactions.\n',
    })
    .input(v.object({ 'ac-id': v.string() })),
  deleteV1AccountingCodesAcId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounting-codes/{ac-id}',
      tags: ['Accounting Codes'],
      summary: 'Delete an accounting code',
      description:
        'This reference describes how to delete an accounting code through the REST API.\n## Prerequisites\nIf you have Zuora Finance enabled on your tenant, then you must have the Delete Unused Accounting Code permission.\n## Limitations\nYou can only delete accounting codes that have never been associated with any transactions. An accounting code must be deactivated before you can delete it.\n',
    })
    .input(v.object({ 'ac-id': v.string() })),
  putV1AccountingCodesAcIdActivate: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-codes/{ac-id}/activate',
      tags: ['Accounting Codes'],
      summary: 'Activate an accounting code',
      description:
        'This reference describes how to activate an accounting code through the REST API.\n\nPrerequisites\n-------------\nIf you have Zuora Finance enabled on your tenant, you must have the Manage Accounting Code permission. \n',
    })
    .input(v.object({ 'ac-id': v.string() })),
  putV1AccountingCodesAcIdDeactivate: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-codes/{ac-id}/deactivate',
      tags: ['Accounting Codes'],
      summary: 'Deactivate an accounting code',
      description:
        'This reference describes how to deactivate an accounting code through the REST API.\n\n## Prerequisites\nIf you have Zuora Finance enabled on your tenant, you must have the Manage Accounting Code permission.\n## Limitations\nYou can only deactivate accounting codes that are not associated with any transactions. \nYou cannot disable accounting codes of type AccountsReceivable.\n',
    })
    .input(v.object({ 'ac-id': v.string() })),
  getV1AccountingPeriods: oc
    .route({
      method: 'GET',
      path: '/v1/accounting-periods',
      tags: ['Accounting Periods'],
      summary: 'List all accounting periods',
      description: 'Retrieves all accounting periods on your tenant.',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
      }),
    ),
  postV1AccountingPeriods: oc.route({
    method: 'POST',
    path: '/v1/accounting-periods',
    tags: ['Accounting Periods'],
    summary: 'Create an accounting period',
    description:
      'Creates an accounting period.\nPrerequisites\n-------------\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Create Accounting Period user permission.\n\nLimitations\n-----------\n* When creating the first accounting period on your tenant, the start date must be equal to or earlier than the date of the earliest transaction on the tenant.\n* Start and end dates of accounting periods must be contiguous. For example, if one accounting period ends on January 31, the next period must start on February 1.\n* If you have the Revenue Recognition Package and have enabled the "Monthly recognition over time" revenue recognition model, the accounting period start date and end date must be on the first day and last day of the month, respectively. Note that the start and end dates do not necessarily have to be in the same month.',
  }),
  getV1AccountingPeriodsApId: oc
    .route({
      method: 'GET',
      path: '/v1/accounting-periods/{ap-id}',
      tags: ['Accounting Periods'],
      summary: 'Retrieve an accounting period',
      description:
        'Retrieves an accounting period.\nPrerequisites\n-------------\n\nYou must have Zuora Finance enabled on your tenant.\n',
    })
    .input(v.object({ 'ap-id': v.string() })),
  putV1AccountingPeriodsApId: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-periods/{ap-id}',
      tags: ['Accounting Periods'],
      summary: 'Update an accounting period',
      description:
        '\nUpdates an accounting period.\n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n\n* You must have the Create Accounting Period user permission. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\nLimitations\n-----------\n\n* You can update the start date of only the earliest accounting period on your tenant. You cannot update the start date of later periods.\n\n* If you update the earliest accounting period, the start date must be equal to or earlier than the date of the earliest transaction on the tenant.\n\n* Start and end dates of accounting periods must be contiguous. For example, if one accounting period ends on January 31, the next period must start on February 1.\n\n* If you have the Revenue Recognition Package and have enabled the "Monthly recognition over time" revenue recognition model, the accounting period start date and end date must be on the first day and last day of the month, respectively. Note that the start and end dates do not necessarily have to be in the same month.\n\n* You cannot update the start date or end date of an accounting period if:\n  * Any revenue has been distributed into the period.\n  * The period has any active journal entries.\n',
    })
    .input(v.object({ 'ap-id': v.string() })),
  deleteV1AccountingPeriodsApId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounting-periods/{ap-id}',
      tags: ['Accounting Periods'],
      summary: 'Delete an accounting period',
      description:
        'Deletes an accounting period.\n\nPrerequisites\n-------------\n\n * You must have Zuora Finance enabled on your tenant.\n\n * You must have the Delete Accounting Period user permission. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\n\nLimitations\n-----------\n\nThe accounting period to be deleted:\n\n* Must be the most recent accounting period\n\n* Must be an open accounting period\n\n* Must have no revenue distributed into it\n\n* Must not have any active journal entries\n\n* Must not be the open-ended accounting period\n\n* Must not be in the process of running a trial balance\n',
    })
    .input(v.object({ 'ap-id': v.string() })),
  putV1AccountingPeriodsApIdClose: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-periods/{ap-id}/close',
      tags: ['Accounting Periods'],
      summary: 'Close an accounting period',
      description:
        'Close an accounting period by accounting period ID.\n\nPrerequisites\n-------------\nYou must have Zuora Finance enabled on your tenant. You must have the Manage Close Process and Run Trial Balance user permissions.\n\nLimitations\n-----------\n* The accounting period cannot already be closed.\n* The accounting period cannot be in the process of running a trial balance.\n* All earlier accounting periods must be closed.\n* There must be no required action items for the accounting period. See Reconcile Transactions Before Closing an Accounting Period for more information.\n\nNotes\n-----\nWhen you close an accounting period in Zuora, a trial balance is automatically run for that period. A successful response means only that the accounting period is now closed, but does not mean that the trial balance has successfully completed.',
    })
    .input(v.object({ 'ap-id': v.string() })),
  putV1AccountingPeriodsApIdPendingClose: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-periods/{ap-id}/pending-close',
      tags: ['Accounting Periods'],
      summary: 'Set an accounting period to pending close',
      description:
        'Sets an accounting period to pending close.\n\n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Manage Close Process and Run Trial Balance user permissions.\n\n            \nLimitations \n -----------\n \n * The accounting period cannot be closed or pending close.\n \n * The accounting period cannot be in the process of running a trial balance.\n \n * All earlier accounting periods must be closed.\n \n \nNotes\n-----\nWhen you set an accounting period to pending close in Zuora, a trial balance is automatically run for that period. A response of `{ "success": true }`  means only that the accounting period status is now pending close, but does not mean that the trial balance has successfully completed. You can use the Get Accounting Period REST API call to view details about the outcome of the trial balance.\n',
    })
    .input(v.object({ 'ap-id': v.string() })),
  putV1AccountingPeriodsApIdReopen: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-periods/{ap-id}/reopen',
      tags: ['Accounting Periods'],
      summary: 'Reopen an accounting period',
      description:
        'Re-opens an accounting period.\nPrerequisites\n-------------\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Manage Close Process and Run Trial Balance user permissions.\n\nLimitations\n-----------\n* The accounting period must be closed or pending close.\n* You can only re-open an accounting period that is immediately previous to an open period.',
    })
    .input(v.object({ 'ap-id': v.string() })),
  putV1AccountingPeriodsApIdRunTrialBalance: oc
    .route({
      method: 'PUT',
      path: '/v1/accounting-periods/{ap-id}/run-trial-balance',
      tags: ['Accounting Periods'],
      summary: 'Run trial balance',
      description:
        'Runs the trial balance for an accounting period. \n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n\n* You must have the Manage Close Process and Run Trial Balance user permissions. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\n          \nLimitations \n-----------\n \n * The accounting period must be open.\n \n * The accounting period cannot already be in the process of running a trial balance.\n \nNotes\n-----\nThe trial balance is run asynchronously. A response of `{ "success": true }` means only that the trial balance has started processing, but does not mean that the trial balance has successfully completed. You can use the [Get Accounting Period](https://www.zuora.com/developer/api-reference/#operation/GET_AccountingPeriod) REST API call to view details about the outcome of the trial balance.\n',
    })
    .input(v.object({ 'ap-id': v.string() })),
  postV1Accounts: oc.route({
    method: 'POST',
    path: '/v1/accounts',
    tags: ['Accounts'],
    summary: 'Create an account',
    description:
      "Creates a customer account with a payment method, a bill-to contact, and an optional sold-to contact. Request and response field descriptions and sample code are provided. Use this operation to optionally create a subscription, invoice for that subscription, and collect payment through the default payment method. The transaction is atomic; if any part fails for any reason, the entire transaction is rolled back.\n\nThis operation is CORS Enabled, so you can use client-side Javascript to invoke the call. \n\n## Notes\n1. The account is created in active status.  \n2. If the `autoPay` field is set to `true` in the request, you must provide one of the `paymentMethod`, `creditCard`, or `hpmCreditCardPaymentMethodId` field, but not multiple. The one provided becomes the default payment method for this account. If the credit card information is declined or cannot be verified, no account is created.\n3. Customer accounts created with this call are automatically be set to Auto Pay.\n4. If either the `workEmail` or `personalEmail` field is specified, then the account's email delivery preference is automatically set to `true`. (In that case, emails go to the `workEmail` address, if it exists, or else the `personalEmail`.) If neither field is specified, the email delivery preference is automatically set to `false`.\n\n## Defaults for customerAcceptanceDate and serviceActivationDate\nDefault values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows.\n\n|        | serviceActivationDate(SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified      | SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n",
  }),
  postV1AccountsBillingDocumentsFilesDeletionJobs: oc.route({
    method: 'POST',
    path: '/v1/accounts/billing-documents/files/deletion-jobs',
    tags: ['Billing Documents'],
    summary: 'Create a job to hard delete billing document files',
    description:
      'Creates an asynchronous job to permanently delete all billing document PDF files for specific accounts. \n\nAfter the deletion job is completed, all billing document PDF files are permanently deleted. To retrieve the status of a deletion job, call [Retrieve a job of hard deleting billing document files](https://www.zuora.com/developer/api-reference/#operation/GET_BillingDocumentFilesDeletionJob).\n\n**Note**: This operation can be used only if you have the Billing user permission "Hard Delete Billing Document Files" enabled. \n',
  }),
  getV1AccountsBillingDocumentsFilesDeletionJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/billing-documents/files/deletion-jobs/{jobId}',
      tags: ['Billing Documents'],
      summary: 'Retrieve a job of hard deleting billing document files',
      description:
        'Retrieves information about an asynchronous job of permanently deleting all billing document PDF files for specific accounts.\n\n**Note**: This operation can be used only if you have the Billing user permission "Hard Delete Billing Document Files" enabled. \n',
    })
    .input(v.object({ jobId: v.string() })),
  getV1AccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account-key}',
      tags: ['Accounts'],
      summary: 'Retrieve an account',
      description:
        "Retrieves basic information about a customer account.\n\nThis operation is a quick retrieval that doesn't include the account's subscriptions, invoices, payments, or usage details. Use Get account summary to get more detailed information about an account.\n",
    })
    .input(v.object({ 'account-key': v.string() })),
  putV1AccountsAccountKey: oc
    .route({
      method: 'PUT',
      path: '/v1/accounts/{account-key}',
      tags: ['Accounts'],
      summary: 'Update an account',
      description:
        'Updates a customer account by specifying the account-key.\n\n## Notes\n1. Only the fields to be changed should be specified.  Any field that is not included in the request body will not be changed.\n2. If an empty field is submitted with this operation, the corresponding field in the account is emptied.\n3. Email addresses: If no email addresses are specified, no change is made to the email addresses on file or to the email delivery preference. If either the **personalEmail** or **workEmail** is specified (or both), the system updates the corresponding email address(es) on file and the email delivery preference is set to `true`. (In that case, emails go to the **workEmail** address, if it exists, or else the **personalEmail**.) On the other hand, if as a result of this call both of the email addresses for the account are empty, the email delivery preference is set to `false`.\n4. The bill-to and sold-to contacts are separate data entities. If you select the **Same as Bill To Contact** check box during account creation, both the Bill To and Sold To contacts are updated upon updating either one because they point to the same contact record. In this case, if you want to update only one of them, you have to first create another contact and update the Bill To or Sold To contact of the customer account to be the newly created one.\n\nFor a use case of this operation, see [Configure payment methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).\n',
    })
    .input(v.object({ 'account-key': v.string() })),
  getV1AccountsAccountKeySummary: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account-key}/summary',
      tags: ['Accounts'],
      summary: 'Retrieve an account summary',
      description:
        'Retrieves detailed information about the specified customer account.\n\nThe response includes the account information and a summary of the account’s subscriptions, invoices, payments, and usages for the last six recently updated subscriptions.\n\n## Notes \nReturns only the six most recent subscriptions based on the subscription updatedDate. Within those subscriptions, there may be many rate plans and many rate plan charges. These items are subject to the maximum limit on the array size. \n',
    })
    .input(v.object({ 'account-key': v.string() })),
  postV1AccountsIdBillingDocumentsGenerate: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{id}/billing-documents/generate',
      tags: ['Billing Documents'],
      summary: 'Generate billing documents by account ID',
      description:
        'Generates draft or posted billing documents for a specified account. You can also generate billing documents for specified subscriptions of a specified account. The billing documents contain invoices and credit memos. To generate credit memos, you must have the Invoice Settlement feature enabled.\n\n**Note**: You cannot generate billing documents for cancelled or suspended subscriptions.\n',
    })
    .input(v.object({ id: v.string() })),
  postV1ActionAmend: oc
    .route({
      method: 'POST',
      path: '/v1/action/amend',
      tags: ['Actions'],
      summary: 'Amend',
      description:
        'Modifies a subscription by creating Amendment objects. However, to modify a subscription, Zuora recommends that you use [Update subscription](https://www.zuora.com/developer/api-reference/#operation/PUT_Subscription) instead of this action. \n\nThe Amend action cannot modify the custom fields on the Subscription object. You must use [Update subscription](https://www.zuora.com/developer/api-reference/#operation/PUT_Subscription) or [Update subscription custom fields of a specified subscription version](https://www.zuora.com/developer/api-reference/#operation/PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersion) to modify the custom fields on the Subscription object.\n\nYou can use this action to create up to 10 Amendment objects. \n\nYou must specify the following fields for each Amendment object:\n\n* `ContractEffectiveDate`\n* `Name`\n* `SubscriptionId`\n* `Type`\n\nAdditionally, the value of `SubscriptionId` must be the same for each Amendment object. You cannot use this operation to update multiple subscriptions.\n\n**Note:** When you call this operation, Zuora modifies the subscription in the order that you specify Amendment objects in the request body.\n\nIf Zuora is unable to create an Amendment object when you call this operation, the entire call fails.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionCreate: oc
    .route({
      method: 'POST',
      path: '/v1/action/create',
      tags: ['Actions'],
      summary: 'Create',
      description:
        'Use the create call to create one or more objects of a specific type. You can specify different types in different create calls, but each create call must apply to only one type of object.\n\n## Limitations \n\nThis call has the following limitations:\n\n* A maximum of 50 objects are supported in a single call.\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To create objects according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n\n\n## How to Use this Call\n\nYou can call create on an array of one or more zObjects. It returns an array of SaveResults, indicating the success or failure of creating each object. The following information applies to this call:\n\n* You cannot pass in null zObjects.\n* You can pass in a maximum of 50 zObjects at a time.\n* All objects must be of the same type.\n\nFor a use case of this call, see [Upload usage records](https://www.zuora.com/developer/api-guides/#Upload-usage-records).\n\n### Using Create and Subscribe Calls \nBoth the create and subscribe calls will create a new account. However, there are differences between the calls.\n\nUse the create call to create an account independent of a subscription.\n\nUse the subscribe call to create the account with the subscription and the initial payment information.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionDelete: oc
    .route({
      method: 'POST',
      path: '/v1/action/delete',
      tags: ['Actions'],
      summary: 'Delete',
      description:
        'Deletes one or more objects of the same type. You can specify different types in different delete calls, but each delete call must apply only to one type of object.\n\nThe following information applies to this call:\n\n* You will need to first determine the IDs for the objects you wish to delete.\n* You cannot pass in any null IDs.\n* All objects in a specific delete call must be of the same type.\n\n\n### Objects per Call\n50 objects are supported in a single call.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionExecute: oc
    .route({
      method: 'POST',
      path: '/v1/action/execute',
      tags: ['Actions'],
      summary: 'Execute',
      description:
        'Use the execute call to execute a process to split an invoice into multiple invoices. The original invoice must be in draft status. The resulting invoices are called split invoices.\n\n**Note:** This feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com). \n\nTo split a draft invoice into multiple split invoices:\n\n1. Use the create call to create a separate InvoiceSplitItem object for each split invoice that you want to create from the original draft invoice.\n2. Use the create call to create a single InvoiceSplit object to collect all of the InvoiceSplitItem objects.\n3. Use the execute call to split the draft invoice into multiple split invoices.\n\nYou need to create InvoiceSplitItem objects and an InvoiceSplit object before you can use the execute call. \n\n* Supported objects: InvoiceSplit\n* Asynchronous process: yes\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionGenerate: oc
    .route({
      method: 'POST',
      path: '/v1/action/generate',
      tags: ['Actions'],
      summary: 'Generate',
      description:
        'Generates an on-demand invoice for a specific customer. This is similar to creating an ad-hoc bill run for a specific customer account in the Zuora UI.\n\n* Supported objects: Invoice\n* Asynchronous process: yes\n\nThe ID of the generated invoice is returned in the response. If multiple invoices are generated, only the id of the first invoice generated is returned. This occurs when an account has multiple subscriptions with the [invoice subscription separately](https://knowledgecenter.zuora.com/BC_Subscription_Management/Subscriptions/B_Creating_Subscriptions/Invoicing_Subscriptions_Separately) option enabled.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionQuery: oc
    .route({
      method: 'POST',
      path: '/v1/action/query',
      tags: ['Actions'],
      summary: 'Query',
      description:
        'The query call sends a query expression by specifying the object to query, the fields to retrieve from that object, and any filters to determine whether a given object should be queried.\n\n\nYou can use [Zuora Object Query Language](https://knowledgecenter.zuora.com/DC_Developers/K_Zuora_Object_Query_Language) (ZOQL) to construct those queries, passing them through the `queryString`.\n\n\nOnce the call is made, the API executes the query against the specified object and returns a query response object to your application. Your application can then iterate through rows in the query response to retrieve information.\n\n## Limitations \n\nThis call has the following limitations:\n\n* All ZOQL keywords must be in lower case.\n* The number of records returned is limited to 2000 records\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To query objects or fields according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionQueryMore: oc
    .route({
      method: 'POST',
      path: '/v1/action/queryMore',
      tags: ['Actions'],
      summary: 'QueryMore',
      description:
        'Use queryMore to request additional results from a previous query call. If your initial query call returns more than 2000 results, you can use queryMore to query for the additional results.\n\n\nAny `queryLocator` results greater than 2,000, will only be stored by Zuora for 5 days before it is deleted.\n\n\n This call sends a request for additional results from an initial query call. If the initial query call returns more than 2000 results, you can use the `queryLocator` returned from query to request the next set of results.\n\n\n**Note:** Zuora expires queryMore cursors after 15 minutes of activity.\n\n\nTo use queryMore, you first construct a query call. By default, the query call will return up to 2000 results. If there are more than 2000 results, query will return a boolean `done`, which will be marked as `false`, and a `queryLocator`, which is a marker you will pass to queryMore to get the next set of results.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionSubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/action/subscribe',
      tags: ['Actions'],
      summary: 'Subscribe',
      description:
        'This call performs many actions.  Use the subscribe call to bundle information required to create at least one new subscription.\n\nThe call takes in an array of SubscribeRequests. Because it takes an array, you can submit a batch of subscription requests at once. You can create up to 50 different subscriptions in a single subscribe call.\n\nThis is a combined call that you can use to perform all of the following tasks in a single call:\n\n* Create accounts\n* Create contacts\n* Create payment methods, including external payment options\n* Create an invoice for the subscription\n* Apply the first payment to a subscription\n\n## Object Limits \n50 objects are supported in a single call.\n\n\n\n## Effective Date\nIf the effective date is in the future, the invoices will not be generated, and there will be no invoice number.\n\n## Subscription Name, Number, and ID \n### Subscription Name and Number \nThe subscription name is a unique identifier for the subscription. If you do not specify a value for the name, Zuora will create one automatically. The automatically generated value is known as the subscription number, such as `A-S00000080`. You cannot change the subscription name or number after creating the subscription. \n\n* **Subscription name**: The name that you set for the subscription.\n* **Subscription number**: The value generated by Zuora automatically if you do not specify a subscription name. \n\nBoth the subscription name and number must be unique. If they are not, an error will occur.\n\n### Subscription ID \nThe subscription ID is a 32-digit ID in the format 4028xxxx. This is also the unique identifier for a subscription. This value is automatically generated by the system and cannot be edited or updated, but it can be queried. One subscription can have only one subscription name or number, but it can have multiple IDs: Each version of a subscription has a different ID.\n\nThe Subscription object contains the fields `OriginalId` and `PreviousSubscriptionId`. `OriginalId` is the ID for the first version of a subscription. `PreviousSubscriptionId` is the ID of the version created immediately prior to the current version.\n\n## Subscription Preview \nYou can preview invoices that would be generated by the subscribe call. \n\nWhen previewing invoices with the subscribe call, the correspondinig Contract Effective, Service Activation, or Customer Acceptance date is required if the subscription contains a charge with its trigger event being set as `ContractEffectiveDate`, `ServiceActivationDate`, or `CustomerAcceptanceDate`.\n\n\n## Invoice Subscriptions Separately\nIf you have enabled the invoice subscriptions separately feature, a subscribe call will generate an invoice for each subscription for every subscription where the field `IsInvoiceSeparate` is set to `true`.\n\nIf the invoice subscriptions separately feature is disabled, a subscribe call will generate a single invoice for all subscriptions.\n\nSee [Invoicing Subscriptions Separately](https://knowledgecenter.zuora.com/BC_Subscription_Management/Subscriptions/B_Creating_Subscriptions/Invoicing_Subscriptions_Separately) for more information.\n\n## Subscriptions and Draft Invoices \nIf a draft invoice that includes charges exists in a customer account, using the subscribe call to create a new subscription and generate an invoice will cause the new subscription to be added to the existing draft invoice. Zuora will then post the invoice. \n\n## When to Use Subscribe and Create Calls \nYou can use either the subscribe call or the create call to create the objects associated with a subscription (accounts, contacts, and so on). There are differences between these calls, however, and some situations are better for one or the other.\n\n### Use the Subscribe Call \nThe subscribe call bundles up all the information you need for a subscription. Use the subscribe call to create new subscriptions when you have all the information you need.\n\nSubscribe calls cannot update BillTo, SoldTo, and Account objects. Payment information objects cannot be updated if there is an existing account ID in the call. These objects are not supported in a subscribe call.\n\n### Use the Create Call \nThe create call is more useful when you want to develop in stages. For example, if you want to first create an account, then a contact, and so on. If you do not have all information available, use the create call. To create a subscription, you must activate the account from Draft status to Active by calling the subscribe call.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ActionUpdate: oc
    .route({
      method: 'POST',
      path: '/v1/action/update',
      tags: ['Actions'],
      summary: 'Update',
      description:
        "\nUpdates the information in one or more objects of the same type. You can specify different types of objects in different update calls, but each specific update call must apply to only one type of object.\n\nYou can update an array of one or more zObjects. It returns an array of SaveResults, indicating the success or failure of updating each object. The following information applies to this call:\n\n* You cannot pass in null zObjects.\n* You can pass in a maximum of 50 zObjects at a time.\n* All objects must be of the same type.\n* For each field in each object, you must determine that object's ID. Then populate the fields that you want update with the new information.\n* Zuora ignores unrecognized fields in update calls. For example, if an optional field is spelled incorrectly or a field that does not exist is specified, Zuora ignores the field and continues to process the call. No error message is returned for unrecognized fields.\n\n## Limitations \n\nThis call has the following limitations:\n\n* A maximum of 50 objects are supported in a single call.\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To update objects or fields according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n",
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1AmendmentsSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v1/amendments/subscriptions/{subscription-id}',
      tags: ['Amendments'],
      summary: 'List all amendments of a subscription',
      description:
        'Retrieves detailed information about the amendment with the specified subscription.',
    })
    .input(v.object({ 'subscription-id': v.string() })),
  getV1AmendmentsAmendmentKey: oc
    .route({
      method: 'GET',
      path: '/v1/amendments/{amendment-key}',
      tags: ['Amendments'],
      summary: 'Retrieve an amendment',
      description: 'Retrieves detailed information about the specified subscription amendment.',
    })
    .input(v.object({ 'amendment-key': v.string() })),
  getV1AsyncJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/async-jobs/{jobId}',
      tags: ['Orders'],
      summary: 'Retrieve the status and response of a job',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nGet the status and response of an asynchronous job. Currently, an asynchronous job created by "Create an order asynchronously" or "Preview an order asynchronously" is supported.\n',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1AsyncOrders: oc
    .route({
      method: 'POST',
      path: '/v1/async/orders',
      tags: ['Orders'],
      summary: 'Create an order asynchronously',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n\nIn the case where a normal "Create an order" operation call will time out, use this operation instead to create an order asynchronously. A job will be creating the order in the back end; the job ID will be returned for tracking the job status and result. \n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        returnIds: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1AsyncOrdersPreview: oc.route({
    method: 'POST',
    path: '/v1/async/orders/preview',
    tags: ['Orders'],
    summary: 'Preview an order asynchronously',
    description:
      '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).       \n\nIn the case where a normal "Preview an order" operation call will time out, use this operation instead to preview an order asynchronously. A job will be previewing the order in the back end; the job ID will be returned for tracking the job status and result.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
    successStatus: 202,
    successDescription: 'Accepted',
  }),
  postV1Attachments: oc
    .route({
      method: 'POST',
      path: '/v1/attachments',
      tags: ['Attachments'],
      summary: 'Create an attachment',
      description:
        'Use the Add Attachment REST request with a multipart/form-data to attach a document file to an Account, a Subscription, an Invoice, a Credit Memo, or a Debit Memo.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(
      v.object({
        description: v.optional(v.string()),
        associatedObjectType: v.picklist([
          'Account',
          'Invoice',
          'Subscription',
          'CreditMemo',
          'DebitMemo',
        ]),
        associatedObjectKey: v.string(),
      }),
    ),
  getV1AttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/v1/attachments/{attachment-id}',
      tags: ['Attachments'],
      summary: 'Retrieve an attachment',
      description:
        'Use the View Attachment REST request to retrieve information about an attachment document.\n',
    })
    .input(v.object({ 'attachment-id': v.string() })),
  putV1AttachmentsAttachmentId: oc
    .route({
      method: 'PUT',
      path: '/v1/attachments/{attachment-id}',
      tags: ['Attachments'],
      summary: 'Update an attachment',
      description:
        'Use the Edit Attachment REST request to make changes to the descriptive fields of an attachment, such as the description and the file name. You cannot change the actual content of the attached file in Zuora. If you need to change the actual content, you need to delete the attachment and add the updated file as a new attachment.',
    })
    .input(v.object({ 'attachment-id': v.string() })),
  deleteV1AttachmentsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/attachments/{attachment-id}',
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        'Use the Delete Attachment REST request to delete an attachment from a Zuora object.',
    })
    .input(v.object({ 'attachment-id': v.string() })),
  getV1AttachmentsObjectTypeObjectKey: oc
    .route({
      method: 'GET',
      path: '/v1/attachments/{object-type}/{object-key}',
      tags: ['Attachments'],
      summary: 'List attachments by object type and key',
      description:
        'Use the View Attachment REST request to get a list of attachments on an account, an invoice, a subscription, a credit memo, or a debit memo.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(
      v.object({
        'object-type': v.picklist([
          'account',
          'invoice',
          'subscription',
          'creditmemo',
          'debitmemo',
        ]),
        'object-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  postV1BillRunsBillRunIdEmails: oc
    .route({
      method: 'POST',
      path: '/v1/bill-runs/{billRunId}/emails',
      tags: ['Bill Run'],
      summary: 'Email billing documents generated from a bill run',
      description:
        'Manually emails all the billing documents that are generated from a specified bill run to your customers. \n\n\nBill runs can generate invoices and credit memos based on your [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos). Credit memos are only available if you have the Invoice Settlement feature enabled.\n\n\nUsing this API operation, the billing documents are sent to the email addresses specified in the **To Email** field of the email templates. The email template used for each billing document is set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n\n\n\n\n\n## Notes\n  - Even though no field is required in the Request body, you still need to specify `{}` in the request. Otherwise, an error will be returned.\n\n\n  - You can only email posted billing documents.\n  \n  \n  - You must activate the following notifications before emailing invoices and credit memos:\n    - **Manual Email For Invoice | Manual Email For Invoice** \n    - **Email Credit Memo | Manually email Credit Memo**\n \n  \n  - To include the invoice PDF in the email, select the **Include Invoice PDF** check box in the **Edit notification** dialog from the Zuora UI. To include the credit memo PDF in the email, select the **Include Credit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the following templates are used for billing documents:\n    - Invoices: **Invoice Posted Default Email Template**\n    - Credit memos: **Manual Email for Credit Memo Default Template**  \n\n    See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n  \n  \n',
    })
    .input(v.object({ billRunId: v.string() })),
  getV1BillingDocuments: oc
    .route({
      method: 'GET',
      path: '/v1/billing-documents',
      tags: ['Billing Documents'],
      summary: 'List billing documents for an account',
      description:
        'Retrieves the information about all billing documents associated with a specified account. The billing documents contain invoices, credit memos, and debit memos. \n\nTo retrieve information about credit memos and debit memos, you must have the Invoice Settlement feature enabled. \n\nYou can use query parameters to restrict the data returned in the response.\n\nExamples:\n- /billing-documents?accountId=4028905f5e4feb38015e50af9aa002d1&sort=+documentDate\n- /billing-documents?accountId=4028905f5e4feb38015e50af9aa002d1&status=Posted\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        accountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Draft', 'Posted', 'Canceled', 'Error'])),
        sort: v.optional(v.string()),
      }),
    ),
  postV1BillingPreviewRuns: oc.route({
    method: 'POST',
    path: '/v1/billing-preview-runs',
    tags: ['Billing Preview Run'],
    summary: 'Create a billing preview run',
    description:
      'Creates a billing preview run for multiple customer accounts.\n\nYou can run up to 20 billing preview runs in batches concurrently. A single batch of customer accounts can only have one billing preview run at a time. So you can have up to 20 batches running at the same time. If you create a billing preview run for all customer batches, you cannot create another billing preview run until this preview run is completed.\n',
  }),
  getV1BillingPreviewRunsBillingPreviewRunId: oc
    .route({
      method: 'GET',
      path: '/v1/billing-preview-runs/{billingPreviewRunId}',
      tags: ['Billing Preview Run'],
      summary: 'Retrieve a billing preview run',
      description:
        'Retrieves a preview of future invoice items for multiple customer accounts through a billing preview run. If you have the Invoice Settlement feature enabled,  you can also retrieve a preview of future credit memo items. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nA billing preview run asynchronously generates a downloadable CSV file containing a preview of invoice item data and credit memo item data for a batch of customer accounts.\n',
    })
    .input(v.object({ billingPreviewRunId: v.string() })),
  postV1Bulk: oc.route({
    method: 'POST',
    path: '/v1/bulk',
    tags: ['Mass Updater'],
    summary: 'Perform a mass action',
    description:
      'Describes how to perform a mass action through the REST API. \n\nUsing this API method, you send a multipart/form-data request containing a `.csv` file with data about the mass action you want to perform. Zuora returns a key and then asynchronously processes the mass action. You can use the key to get details about the result of the mass action.\n\nIf you want to use this operation to perform the Mass Payment Upload (MPU) mass action, see [Mass Payment Upload](https://knowledgecenter.zuora.com/Billing/Finance/Mass_Updater/Mass_Payment_Upload) for more information.\n',
  }),
  getV1BulkBulkKey: oc
    .route({
      method: 'GET',
      path: '/v1/bulk/{bulk-key}',
      tags: ['Mass Updater'],
      summary: 'List all results of a mass action',
      description:
        'Describes how to get information about the result of a mass action through the REST API. \n',
    })
    .input(v.object({ 'bulk-key': v.string() })),
  putV1BulkBulkKeyStop: oc
    .route({
      method: 'PUT',
      path: '/v1/bulk/{bulk-key}/stop',
      tags: ['Mass Updater'],
      summary: 'Stop a mass action',
      description:
        'Describes how to stop a mass action through the REST API. You can stop a mass action when its status is Pending or Processing. After you have stopped a mass action, you can get the mass action result to see details of the mass action.\n\n- If you stop a mass action when its status is Pending, no response file is generated because no records have been processed.\n\n- If you stop a mass action when its status is Processing, a response file is generated. You can check the response file to see which records have been processed and which have not. In the response file, the **Success** column has the value `Y` (successful) or `N` (failed) for processed records, and a blank value for unprocessed records.\n\nRecords that have already been processed when a mass action is stopped are not rolled back.\n',
    })
    .input(v.object({ 'bulk-key': v.string() })),
  getV1CatalogProductProductId: oc
    .route({
      method: 'GET',
      path: '/v1/catalog/product/{product-id}',
      tags: ['Catalog'],
      summary: 'Retrieve a product',
      description:
        'Retrieves detailed information about a specific product, including information about its product rate plans and charges. \n',
    })
    .input(v.object({ 'product-id': v.string() })),
  getV1CatalogProducts: oc
    .route({
      method: 'GET',
      path: '/v1/catalog/products',
      tags: ['Catalog'],
      summary: 'List all products',
      description:
        'Retrieves the entire product catalog, including all products, features, and their corresponding product rate plans, charges. Products are returned in reverse chronological order on the `UpdatedDate` field. \n\nWith product rate plans and rate plan charges, the REST API has a maximum array size. \n\nFor a use case of this operation, see [Retrieve the product catalog](https://www.zuora.com/developer/api-guides/#Retrieve-the-product-catalog).\n',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    ),
  postV1CatalogProductsProductIdShare: oc
    .route({
      method: 'POST',
      path: '/v1/catalog/products/{product-id}/share',
      tags: ['Catalog'],
      summary: 'Multi-entity: Share a product with an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nShares a product with a target entity. Zuora synchronizes the shared products to the target entity after sharing. For more information about product sharing, see [Products Sharing Across Entities](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Multi-entity/C_Business_Objects_Sharing_Across_Entities/B_Products_Sharing_Across_Entities).\n\nNote that:\n\n- You must finish all the [prerequisites](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Multi-entity/C_Business_Objects_Sharing_Across_Entities/B_Products_Sharing_Across_Entities/Share_Products) before sharing products with other entities. \n\n- Only source entity administrators have permission to share products with other entities. You must make the call as a source entity administrator.\n\n- Currently, you can only share a product with one entity at a time. An error occurs if you try to share a product to more than one entity.\n',
    })
    .input(v.object({ 'product-id': v.string() })),
  getV1ChargeRevenueSummariesSubscriptionChargesChargeKey: oc
    .route({
      method: 'GET',
      path: '/v1/charge-revenue-summaries/subscription-charges/{charge-key}',
      tags: ['Charge Revenue Summaries'],
      summary: 'Retrieve a charge revenue summary by charge ID',
      description:
        'Retrieves the details of a charge revenue summary by specifying the subscription charge ID. This response retrieves all revenue items associated with a charge revenue summary.\n',
    })
    .input(v.object({ 'charge-key': v.string() })),
  getV1ChargeRevenueSummariesCrsNumber: oc
    .route({
      method: 'GET',
      path: '/v1/charge-revenue-summaries/{crs-number}',
      tags: ['Charge Revenue Summaries'],
      summary: 'List all details of a charge revenue summary',
      description:
        'Retrieves the details of a charge revenue summary by specifying the charge revenue summary number. The response includes all revenue items associated with the charge revenue summary.\n',
    })
    .input(v.object({ 'crs-number': v.string() })),
  postV1Connections: oc.route({
    method: 'POST',
    path: '/v1/connections',
    tags: ['Connections'],
    summary: 'Establish a connection to Zuora REST API',
    description:
      "Establishes a connection to the Zuora REST API service based on a valid user credentials. \n\n**Note:**This is a legacy REST API. Zuora recommends you to use [OAuth](https://www.zuora.com/developer/api-reference/#section/Authentication/OAuth-v2.0) for authentication instead. \n\nThis call authenticates the user and returns an API session cookie that's used to authorize subsequent calls to the REST API. The credentials must belong to a user account that has permission to access the API service.\n\nAs noted elsewhere, it's strongly recommended that an account used for Zuora API activity is never used to log into the Zuora UI.  Once an account is used to log into the UI, it may be subject to periodic forced password changes, which may eventually lead to authentication failures when using the API.\n",
  }),
  putV1ContactsContactIdScrub: oc
    .route({
      method: 'PUT',
      path: '/v1/contacts/{contactId}/scrub',
      tags: ['Contacts'],
      summary: 'Scrub a contact',
      description:
        '\nScrubs the sensitive data of a specific contact. \n\nYou can use this operation to replace all sensitive data in a contact and its related contact snapshot with dummy values that will be stored in Zuora databases. \n\nAfter scrubbing a contact, it is good practice to delete it. Otherwise, it might cause errors in subsequent operations.\n\n**Note**: To use this operation, you must ensure that the "Scrub Sensitive Data of Contact" billing permission is enabled in your user role. Contact your tenant administrator if you want to enable this permission. See [Scrub Contacts](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/A_How_to_Manage_Customer_Accounts/B_Key_Contacts/Scrub_Contacts) for more information.\n',
    })
    .input(v.object({ contactId: v.string() })),
  getV1Creditmemos: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos',
      tags: ['Credit Memos'],
      summary: 'List credit memos',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all credit memos. \n\nFor a use case of this operation, see [Get credit memo](https://www.zuora.com/developer/api-guides/#Get-credit-memo).\n\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n  \nExamples:\n\n- /v1/creditmemos?status=Posted\n\n- /v1/creditmemos?referredInvoiceId=null&status=Draft\n\n- /v1/creditmemos?status=Posted&type=External&sort=+number\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        autoApplyUponPosting: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        excludeFromAutoApplyRules: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        totalTaxExemptAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        transferredToAccounting: v.optional(
          v.picklist(['Processing', 'Yes', 'No', 'Error', 'Ignore']),
        ),
        unappliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  postV1Creditmemos: oc.route({
    method: 'POST',
    path: '/v1/creditmemos',
    tags: ['Credit Memos'],
    summary: 'Create a credit memo from a charge',
    description:
      '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc credit memo from a product rate plan charge. Zuora supports the creation of credit memos from any type of product rate plan charge. The charges can also have any amount and any charge model, except for discout charge models. \n\nWhen credit memos are created from product rate plan charges, the specified amount with decimal places is now validated based on the decimal places supported by each currency.\n\nYou can create a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nFor a use case of this operation, see [Create credit memo](https://www.zuora.com/developer/api-guides/#Create-credit-memo).\n',
  }),
  getV1CreditmemosCreditMemoId: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}',
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific credit memo.\n\nFor a use case of this operation, see [Get credit memo](https://www.zuora.com/developer/api-guides/#Get-credit-memo).\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoId: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}',
      tags: ['Credit Memos'],
      summary: 'Update a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a credit memo. Currently, Zuora supports updating tax-exclusive memo items, but does not support updating tax-inclusive memo items. \n\nIf the amount of a memo item is updated, the tax will be recalculated in the following conditions:\n  - The memo is created from a product rate plan charge and you use Avalara to calculate the tax.\n  - The memo is created from an invoice and you use Avalara or Zuora Tax to calculate the tax.\n\nYou can update a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  deleteV1CreditmemosCreditMemoId: oc
    .route({
      method: 'DELETE',
      path: '/v1/creditmemos/{creditMemoId}',
      tags: ['Credit Memos'],
      summary: 'Delete a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a credit memo. Only credit memos with the Cancelled status can be deleted. \n\nYou can delete a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoIdApply: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}/apply',
      tags: ['Credit Memos'],
      summary: 'Apply a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nApplies a posted credit memo to one or more invoices and debit memos. \n\nYou can apply a credit memo to an invoice or a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you apply a credit memo, the total number of credit memo items and the items that credit memo items to be applied to must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the following instructions:\n\n- If you want to apply one credit memo to multiple invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to apply one credit memo to a single invoice or debit memo with a large volume of items, you have to specify invoice items or debit memo items in the request. The maximum number of invoice items or debit memo items that you can specify in the request is 1,000.\n- If a credit memo has a large volume of items, you have to specify credit memo items in the request. The maximum number of credit memo items that you can specify in the request is 1,000.\n        \nIf the Proration application rule is used, when applying credit memos, the following quantity must be less than or equal to 10,000: \n\n(number of invoice items + number of debit memo items) * number of credit memo items\n\nOtherwise, the First In First Out rule will be used instead of the Proration rule.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoIdCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}/cancel',
      tags: ['Credit Memos'],
      summary: 'Cancel a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a credit memo. Only credit memos with the Draft status can be cancelled. \n\nYou can cancel a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  postV1CreditmemosCreditMemoIdEmails: oc
    .route({
      method: 'POST',
      path: '/v1/creditmemos/{creditMemoId}/emails',
      tags: ['Credit Memos'],
      summary: 'Email a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nSends a posted credit memo to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Email Credit Memo | Manually email Credit Memo** notification before emailing credit memos. To include the credit memo PDF in the email, select the **Include Credit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Manual Email for Credit Memo Default Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The credit memos are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  postV1CreditmemosCreditMemoIdFiles: oc
    .route({
      method: 'POST',
      path: '/v1/creditmemos/{creditMemoId}/files',
      tags: ['Credit Memos'],
      summary: 'Upload a file for a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUploads an externally generated PDF file for a credit memo that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Modify Credit Memo permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one credit memo.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  getV1CreditmemosCreditMemoIdItems: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/items',
      tags: ['Credit Memos'],
      summary: 'List credit memo items',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a credit memo. A credit memo item is a single line item in a credit memo. \n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n    \n  - /v1/creditmemos/402890245c7ca371015c7cb40ac30015/items?amount=100\n  \n  - /v1/creditmemos/402890245c7ca371015c7cb40ac30015/items?amount=100&sort=createdDate\n    \n',
    })
    .input(
      v.object({
        creditMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  getV1CreditmemosCreditMemoIdItemsCmitemid: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/items/{cmitemid}',
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific item of a credit memo. A credit memo item is a single line item in a credit memo.\n',
    })
    .input(v.object({ cmitemid: v.string(), creditMemoId: v.string() })),
  getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/items/{cmitemid}/taxation-items',
      tags: ['Credit Memos'],
      summary: 'List all taxation items of a credit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the taxation items of a specific credit memo item. \n',
    })
    .input(
      v.object({
        cmitemid: v.string(),
        creditMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    ),
  getV1CreditmemosCreditMemoIdParts: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/parts',
      tags: ['Credit Memos'],
      summary: 'List all parts of a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a credit memo. A credit memo can consist of an unapplied part, and several parts applied to invoices and debit memos. You can use this operation to get all the applied and unapplied portions of a credit memo.\n',
    })
    .input(
      v.object({
        creditMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1CreditmemosCreditMemoIdPartsPartid: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/parts/{partid}',
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific credit memo part. A credit memo can consist of an unapplied part, and several parts applied to invoices and debit memos.\n',
    })
    .input(v.object({ partid: v.string(), creditMemoId: v.string() })),
  getV1CreditmemosCreditMemoIdPartsPartidItemparts: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/parts/{partid}/itemparts',
      tags: ['Credit Memos'],
      summary: 'List all credit memo part items',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a credit memo part. A credit memo part item is a single line item in a credit memo part. A credit memo part can consist of several different types of items.\n',
    })
    .input(
      v.object({
        partid: v.string(),
        creditMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid: oc
    .route({
      method: 'GET',
      path: '/v1/creditmemos/{creditMemoId}/parts/{partid}/itemparts/{itempartid}',
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo part item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific credit memo part item.  A credit memo part item is a single line item in a credit memo part. A credit memo part can consist of several different types of items.\n',
    })
    .input(v.object({ partid: v.string(), itempartid: v.string(), creditMemoId: v.string() })),
  postV1CreditmemosCreditMemoIdPdfs: oc
    .route({
      method: 'POST',
      path: '/v1/creditmemos/{creditMemoId}/pdfs',
      tags: ['Credit Memos'],
      summary: 'Generate a credit memo PDF file',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates a PDF file for a specified credit memo. To access the generated PDF file, you can download it by clicking **View PDF** on the detailed credit memo page through the Zuora UI.\n\nThis REST API operation can be used only if you have the billing document file generation feature and the Billing user permission "Regenerate PDF" enabled.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoIdPost: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}/post',
      tags: ['Credit Memos'],
      summary: 'Post a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nPosts a credit memo to activate it. You can post credit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  postV1CreditmemosCreditMemoIdTaxationitems: oc
    .route({
      method: 'POST',
      path: '/v1/creditmemos/{creditMemoId}/taxationitems',
      tags: ['Credit Memos'],
      summary: 'Create taxation items for a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates taxation items for a credit memo.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoIdUnapply: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}/unapply',
      tags: ['Credit Memos'],
      summary: 'Unapply a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nUnapplies an applied credit memo from one or more invoices and debit memos. The full applied amount from invoices and debit memos is transferred into the unapplied amount of the credit memo. \n\nYou can unapply a credit memo from an invoice or a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you unapply a credit memo, the total number of credit memo items and the items that credit memo items to be unapplied from must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the following instructions:\n\n- If you want to unapply one credit memo without specifying invoices or debit memos, you have to specify the invoices or debit memos in the request.\n- If you want to unapply one credit memo from multiple specified invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to unapply one credit memo from a single invoice or debit memo with a large volume of items, you have to specify invoice items or debit memo items in the request. The maximum number of invoice items or debit memo items that you can specify in the request is 1,000.\n- If a credit memo has a large volume of items, you have to specify credit memo items in the request. The maximum number of credit memo items that you can specify in the request is 1,000.\n\n\nIf the Proration application rule is used, when unapplying credit memos, the following quantity must be less than or equal to 10,000: \n\n(number of invoice items + number of debit memo items) * number of credit memo items\n\nOtherwise, the First In First Out rule will be used instead of the Proration rule.\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  putV1CreditmemosCreditMemoIdUnpost: oc
    .route({
      method: 'PUT',
      path: '/v1/creditmemos/{creditMemoId}/unpost',
      tags: ['Credit Memos'],
      summary: 'Unpost a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnposts a credit memo that is in Posted status. If a credit memo has been applied or refunded, you are not allowed to unpost it. After a credit memo is unposted, its status becomes Draft. \n\nYou can unpost credit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
    })
    .input(v.object({ creditMemoId: v.string() })),
  postV1CreditmemosCreditmemoIdRefunds: oc
    .route({
      method: 'POST',
      path: '/v1/creditmemos/{creditmemoId}/refunds',
      tags: ['Credit Memos'],
      summary: 'Refund a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRefunds a full or partial posted credit memo to your customers. Only the amount of unapplied part could be refunded. \n\nYou can refund a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you refund a credit memo, the total number of credit memo items to be refunded must be less than or equal to 10,000.\n\nFor a use case of this operation, see [Refund processing](https://www.zuora.com/developer/api-guides/#Refund-processing).\n',
    })
    .input(v.object({ creditmemoId: v.string() })),
  getV1CustomExchangeRatesCurrency: oc
    .route({
      method: 'GET',
      path: '/v1/custom-exchange-rates/{currency}',
      tags: ['Custom Exchange Rates'],
      summary: 'List custom exchange rates by currency',
      description:
        'This feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nThis reference describes how to query custom foreign exchange rates from Zuora. You can use this API method to query exchange rates only if you use a custom exchange rate provider and upload rates with the Import Foreign Exchange Rates mass action. \n',
    })
    .input(v.object({ currency: v.string(), startDate: v.string(), endDate: v.string() })),
  getV1Debitmemos: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos',
      tags: ['Debit Memos'],
      summary: 'List debit memos',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about all debit memos associated with all customer accounts.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/debitmemos?status=Posted\n\n- /v1/debitmemos?referredInvoiceId=null&status=Draft\n\n- /v1/debitmemos?status=Posted&type=External&sort=+number\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        beAppliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        debitMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        totalTaxExemptAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  postV1Debitmemos: oc.route({
    method: 'POST',
    path: '/v1/debitmemos',
    tags: ['Debit Memos'],
    summary: 'Create a debit memo from a charge',
    description:
      '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc debit memo from a product rate plan charge. Zuora supports the creation of debit memos from any type of product rate plan charge. The charges can also have any amount and any charge model, except for discout charge models.\n\nWhen debit memos are created from product rate plan charges, the specified amount with decimal places is now validated based on the decimal places supported by each currency.\n\nYou can create a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
  }),
  putV1Debitmemos: oc.route({
    method: 'PUT',
    path: '/v1/debitmemos',
    tags: ['Debit Memos'],
    summary: 'Update debit memos',
    description:
      '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nUpdates the due date for multiple debit memos in batches with one call. \n',
  }),
  getV1DebitmemosDebitMemoId: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos/{debitMemoId}',
      tags: ['Debit Memos'],
      summary: 'Retrieve a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific debit memo.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  putV1DebitmemosDebitMemoId: oc
    .route({
      method: 'PUT',
      path: '/v1/debitmemos/{debitMemoId}',
      tags: ['Debit Memos'],
      summary: 'Update a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a debit memo. Currently, Zuora supports updating tax-exclusive memo items, but does not support updating tax-inclusive memo items. \n\nIf the amount of a memo item is updated, the tax will be recalculated in the following conditions:\n  - The memo is created from a product rate plan charge and you use Avalara to calculate the tax.\n  - The memo is created from an invoice and you use Avalara or Zuora Tax to calculate the tax.\n\nYou can update a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  deleteV1DebitmemosDebitMemoId: oc
    .route({
      method: 'DELETE',
      path: '/v1/debitmemos/{debitMemoId}',
      tags: ['Debit Memos'],
      summary: 'Delete a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a debit memo. Only debit memos with the Cancelled status can be deleted. \n\nYou can delete a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  getV1DebitmemosDebitMemoIdApplicationParts: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos/{debitMemoId}/application-parts',
      tags: ['Debit Memos'],
      summary: 'List all application parts of a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves information about the payments or credit memos that are applied to a specified debit memo.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  putV1DebitmemosDebitMemoIdCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/debitmemos/{debitMemoId}/cancel',
      tags: ['Debit Memos'],
      summary: 'Cancel a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a debit memo. Only debit memos with the Draft status can be cancelled. \n\nYou can cancel a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  postV1DebitmemosDebitMemoIdCollect: oc
    .route({
      method: 'POST',
      path: '/v1/debitmemos/{debitMemoId}/collect',
      tags: ['Debit Memos'],
      summary: 'Collect a posted debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nThis API operation provides an easy way to let the client-side to collect an existing posted debit memo.\nIt supports the following steps:\n  1. Apply unapplied credit memos to the posted debit memo by Oldest-First-Largest-First rule if there are more than one unapplied credit memos.\n  2. Apply unapplied payments to the posted debit memo by Oldest-First-Largest-First rule if there are more than one unapplied payments.\n  3. Process payment to the posted debit memo if there is an open-balance on it.\n\n**Reistrictions**\n\nSince this API will do lots of works, and some of them are resource consuming, we need to resitrict the usage of this API by the following conditions:\n  1. If the target debit memo gets more than 10 debit memo items, the request will be rejected.\n  2. If `CreditMemo` is specified in `applicationOrder`, when there are more than 25 credit memos will be used to apply to the debit memo, the request will be rejected.\n  3. If `CreditMemo` is specified in `applicationOrder`, when there are more than 100 credit memo items will be used to apply to the debit memo, the request will be rejected.\n  4. If `UnappliedPayment` is specified in `applicationOrder`, when there are more than 25 payments will be used to apply to the debit memo, the request will be rejected.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  postV1DebitmemosDebitMemoIdEmails: oc
    .route({
      method: 'POST',
      path: '/v1/debitmemos/{debitMemoId}/emails',
      tags: ['Debit Memos'],
      summary: 'Email a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nSends a posted debit memo to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Email Debit Memo | Manually email Debit Memo** notification before emailing debit memos. To include the debit memo PDF in the email, select the **Include Debit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Manual Email for Debit Memo Default Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The debit memos are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  postV1DebitmemosDebitMemoIdFiles: oc
    .route({
      method: 'POST',
      path: '/v1/debitmemos/{debitMemoId}/files',
      tags: ['Debit Memos'],
      summary: 'Upload a file for a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUploads an externally generated PDF file for a debit memo that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Debit Memo permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one debit memo.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  getV1DebitmemosDebitMemoIdItems: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos/{debitMemoId}/items',
      tags: ['Debit Memos'],
      summary: 'List debit memo items',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a debit memo. A debit memo item is a single line item in a debit memo. \n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/debitmemos/402890245c7ca371015c7cb40b28001f/items?amount=100\n\n- /v1/debitmemos/402890245c7ca371015c7cb40b28001f/items?amount=100&sort=createdDate\n',
    })
    .input(
      v.object({
        debitMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        beAppliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  getV1DebitmemosDebitMemoIdItemsDmitemid: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos/{debitMemoId}/items/{dmitemid}',
      tags: ['Debit Memos'],
      summary: 'Retrieve a debit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about a specific item of a debit memo. A debit memo item is a single line item in a debit memo.\n',
    })
    .input(v.object({ dmitemid: v.string(), debitMemoId: v.string() })),
  getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems: oc
    .route({
      method: 'GET',
      path: '/v1/debitmemos/{debitMemoId}/items/{dmitemid}/taxation-items',
      tags: ['Debit Memos'],
      summary: 'List all taxation items of a debit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the taxation items of a specific debit memo item.\n',
    })
    .input(
      v.object({
        dmitemid: v.string(),
        debitMemoId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    ),
  postV1DebitmemosDebitMemoIdPdfs: oc
    .route({
      method: 'POST',
      path: '/v1/debitmemos/{debitMemoId}/pdfs',
      tags: ['Debit Memos'],
      summary: 'Generate a debit memo PDF file',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a PDF file for a specified debit memo. To access the generated PDF file, you can download it by clicking **View PDF** on the detailed debit memo page through the Zuora UI.\n\nThis REST API operation can be used only if you have the billing document file generation feature and the Billing user permission "Regenerate PDF" enabled.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  putV1DebitmemosDebitMemoIdPost: oc
    .route({
      method: 'PUT',
      path: '/v1/debitmemos/{debitMemoId}/post',
      tags: ['Debit Memos'],
      summary: 'Post a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nPosts a debit memo to activate it. You can post debit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  postV1DebitmemosDebitMemoIdTaxationitems: oc
    .route({
      method: 'POST',
      path: '/v1/debitmemos/{debitMemoId}/taxationitems',
      tags: ['Debit Memos'],
      summary: 'Create taxation items for a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates taxation items for a debit memo.\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  putV1DebitmemosDebitMemoIdUnpost: oc
    .route({
      method: 'PUT',
      path: '/v1/debitmemos/{debitMemoId}/unpost',
      tags: ['Debit Memos'],
      summary: 'Unpost a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnposts a debit memo that is in Posted status. If any credit memo or payment has been applied to a debit memo, you are not allowed to unpost the debit memo. After a debit memo is unposted, its status becomes Draft.\n\nYou can unpost debit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
    })
    .input(v.object({ debitMemoId: v.string() })),
  getV1DescribeObject: oc
    .route({
      method: 'GET',
      path: '/v1/describe/{object}',
      tags: ['Describe'],
      summary: 'Describe an object',
      description:
        'Provides a reference listing of each object that is available in your Zuora tenant.\n\nThe information returned by this call is useful if you are using [CRUD: Create Export](https://www.zuora.com/developer/api-reference/#operation/Object_POSTExport) or the [AQuA API](https://knowledgecenter.zuora.com/DC_Developers/T_Aggregate_Query_API) to create a data source export. See [Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) for more information.\n\n## Response\nThe response contains an XML document that lists the fields of the specified object. Each of the object\'s fields is represented by a `<field>` element in the XML document.\n    \nEach `<field>` element contains the following elements:\n\n| Element      | Description                                                                                                                                                                                                                                                                                  |\n|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| `<name>`     | API name of the field.                                                                                                                                                                                                                                                                       |\n| `<label>`    | Name of the field in the Zuora user interface.                                                                                                                                                                                                                                               |\n| `<type>`     | Data type of the field. The possible data types are: `boolean`, `date`, `datetime`, `decimal`, `integer`, `picklist`, `text`, `timestamp`, and `ZOQL`. If the data type is `picklist`, the `<field>` element contains an `<options>` element that lists the possible values of the field.    |\n| `<contexts>` | Specifies the availability of the field. If the `<contexts>` element lists the `export` context, the field is available for use in data source exports.                                                                                                                                                |\n\nThe `<field>` element contains other elements that provide legacy information about the field. This information is not directly related to the REST API.\n\nResponse sample:\n```xml\n<?xml version="1.0" encoding="UTF-8"?>\n<object>\n  <name>ProductRatePlanCharge</name>\n  <label>Product Rate Plan Charge</label>\n  <fields>\n    ...\n    <field>\n      <name>TaxMode</name>\n      <label>Tax Mode</label>\n      <type>picklist</type>\n      <options>\n        <option>TaxExclusive</option>\n        <option>TaxInclusive</option>\n      </options>\n      <contexts>\n        <context>export</context>\n      </contexts>\n      ...\n    </field>\n    ...\n  </fields>\n</object>\n```\n\nIt is strongly recommended that your integration checks `<contexts>` elements in the response. If your integration does not check `<contexts>` elements, your integration may process fields that are not available for use in data source exports. See [Changes to the Describe API](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL/Changes_to_the_Describe_API) for more information.\n',
      successDescription: 'Returns an XML document that lists the fields of the specified object\n',
    })
    .input(v.object({ object: v.string() })),
  postV1DocumentProperties: oc.route({
    method: 'POST',
    path: '/v1/document-properties',
    tags: ['Document Properties'],
    summary: 'Create document properties',
    description:
      '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nCreates custom document properties for a billing document. For example, a document property can be a custom name used for files generated for billing documents. Billing documents include invoices, credit memos, and debit memos.\n\nIf you want to configure custom file names for billing documents created through API operations, you have to call this operation before posting the billing documents. \n\n**Note:** You can create document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
  }),
  putV1DocumentPropertiesDocumentPropertiesId: oc
    .route({
      method: 'PUT',
      path: '/v1/document-properties/{documentPropertiesId}',
      tags: ['Document Properties'],
      summary: 'Update document properties',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nUpdates document properties with a specific ID for a billing document. Billing documents include invoices, credit memos, and debit memos.\n\n**Note:** You can update document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
    })
    .input(v.object({ documentPropertiesId: v.string() })),
  deleteV1DocumentPropertiesDocumentPropertiesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/document-properties/{documentPropertiesId}',
      tags: ['Document Properties'],
      summary: 'Delete document properties',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDeletes document properties with a specific ID for a billing document. Billing documents include invoices, credit memos, and debit memos.\n\n**Note:** You can delete document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
    })
    .input(v.object({ documentPropertiesId: v.string() })),
  getV1DocumentPropertiesDocumentTypeDocumentId: oc
    .route({
      method: 'GET',
      path: '/v1/document-properties/{documentType}/{documentId}',
      tags: ['Document Properties'],
      summary: 'List all properties of a billing document',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\n Retrieve information about document properties of a billing document. Billing documents include invoices, credit memos, and debit memos.\n \n **Note:** You can retrieve information about document properties of credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
    })
    .input(
      v.object({
        documentType: v.picklist(['Invoice', 'CreditMemo', 'DebitMemo']),
        documentId: v.string(),
      }),
    ),
  getV1Entities: oc
    .route({
      method: 'GET',
      path: '/v1/entities',
      tags: ['Entities'],
      summary: 'Multi-entity: List entities',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\n\nRetrieves detailed information of certain entities in a multi-entity hierarchy.\n\n\nYou can retrieve:\n\n - Provisioned entities\n  \n - Unprovisioned entities\n  \n - Both provisioned and unprovisioned entities\n\n## User Access Permission\n\nYou can make the call as any entity user.\n',
    })
    .input(v.object({ provisioned: v.optional(v.string()) })),
  postV1Entities: oc.route({
    method: 'POST',
    path: '/v1/entities',
    tags: ['Entities'],
    summary: 'Multi-entity: Create an entity',
    description:
      '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nCreates an entity in a multi-entity hierarchy.\n\n## User Access Permission\nYou must make the call as a global entity administrator.\n\n## Notes\n* We recommend that you assign only one administrator to manage the entity hierarchy, because an administrator of the global entity by default can only access to the entities that are created by themselves.\n',
  }),
  getV1EntitiesId: oc
    .route({
      method: 'GET',
      path: '/v1/entities/{id}',
      tags: ['Entities'],
      summary: 'Multi-entity: Retrieve an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRetrieves detailed information about a specified entity.\n\n## User Access Permission\nYou can make the call as any entity user.     \n',
    })
    .input(v.object({ id: v.string() })),
  putV1EntitiesId: oc
    .route({
      method: 'PUT',
      path: '/v1/entities/{id}',
      tags: ['Entities'],
      summary: 'Multi-entity: Update an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nEdits the following information about an unprovisioned entity:\n\n - Name\n \n - Display name\n \n - Locale\n \n - Timezone\n\n## User Access Permission\nYou must make the call as a global entity administrator.\n\n## Notes\n* You are not allowed to edit the locale and time zone of the provisioned entities through the REST API.\n* You are not allowed to edit the display name of the global entity.\n',
    })
    .input(v.object({ id: v.string() })),
  deleteV1EntitiesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/entities/{id}',
      tags: ['Entities'],
      summary: 'Multi-entity: Delete an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRemoves an entity and its sub-entities from a multi-entity hierarchy. You can only remove unprovisioned entities. An error occurred when you remove a provisioned entity.\n\n## User Access Permission\nYou must make the call as a global entity administrator.   \n',
    })
    .input(v.object({ id: v.string() })),
  putV1EntitiesIdProvision: oc
    .route({
      method: 'PUT',
      path: '/v1/entities/{id}/provision',
      tags: ['Entities'],
      summary: 'Multi-entity: Provision an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nProvisions an entity. You can only provision an entity if its parent entity is provisioned.\n\n## User Access Permission\nYou must make the call as a global entity administrator. \n\n## Notes\n* Zuora does not allow you to remove a provisioned entity from the multi-entity hierarchy. So before you provision an entity, make sure that you put the entity in the correct place in the multi-entity hierarchy. \n',
    })
    .input(v.object({ id: v.string() })),
  getV1EntityConnections: oc
    .route({
      method: 'GET',
      path: '/v1/entity-connections',
      tags: ['Entity Connections'],
      summary: 'Multi-entity: List connections',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nRetrieves information about certain connections for a specified entity. You can specify the entity to retrieve in the `Zuora-Entity-Ids` request header.\n\nYou can retrieve:\n - Inbound connections\n - Outbound connections\n - Both inbound and outbound connections\n\n## User Access Permission\nYou can make the call as any entity user. \n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        type: v.optional(v.picklist(['inbound', 'outbound'])),
      }),
    ),
  postV1EntityConnections: oc.route({
    method: 'POST',
    path: '/v1/entity-connections',
    tags: ['Entity Connections'],
    summary: 'Multi-entity: Initiate a connection request',
    description:
      '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nInitiates a connection request from a source entity to a target entity.\n\n## User Access Permission\nYou must make the call as a source entity administrator. Also, this administrator must have permission to access to the target entity.\n',
  }),
  putV1EntityConnectionsConnectionIdAccept: oc
    .route({
      method: 'PUT',
      path: '/v1/entity-connections/{connection-id}/accept',
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Accept a connection request',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nAccepts a connection request.\n\n## User Access Permission\nYou must make the call as an entity administrator to accept a connection request.\n',
    })
    .input(v.object({ 'connection-id': v.string() })),
  putV1EntityConnectionsConnectionIdDeny: oc
    .route({
      method: 'PUT',
      path: '/v1/entity-connections/{connection-id}/deny',
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Deny a connection request',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDenies a connection request.\n\n## User Access Permission\nYou must make the call as an entity administrator to deny a connection request.\n',
    })
    .input(v.object({ 'connection-id': v.string() })),
  putV1EntityConnectionsConnectionIdDisconnect: oc
    .route({
      method: 'PUT',
      path: '/v1/entity-connections/{connection-id}/disconnect',
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Disconnect a connection',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDisconnects an established connection. If you have shared objects from a global entity to a target entity, disconnecting the connection will break the mapping relationship between these entities and cannot be recovered later.\n\n## User Access Permission\nYou must make the call as an administrator of the target entity or source entity.\n',
    })
    .input(v.object({ 'connection-id': v.string() })),
  getV1FilesFileId: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file-id}',
      tags: ['Files'],
      summary: 'Retrieve a file',
      description:
        'Retrieve files such as export results, invoices, and accounting period reports.\n\nThe response content type depends on the type of file that you retrieve.\nFor example, if you retrieve an invoice PDF, the value of the `Content-Type`\nheader in the response is `application/pdf;charset=UTF-8`.\n\nOther content types include:\n\n- `text/csv` for CSV files\n- `application/msword` for Microsoft Word files\n- `application/vnd.ms-excel` and `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`\n  for Microsoft Excel files (*.xls* and *.xlsx* respectively)\n- `application/zip` and `application/x-gzip` for ZIP and Gzip files respectively\n- `text/html` for HTML files\n- `text/plain` for text files\n\nThe response always contains character encoding information in the `Content-Type` header.\nFor example, `Content-Type: application/zip;charset=UTF-8`.\n\n**Note:** The maximum file size is 2,047 MB. If you have a data request that exceeds this limit, Zuora returns the following 403 response: `<security:max-object-size>2047MB</security:max-object-size>`. Submit a request at <a href="http://support.zuora.com/" target="_blank">Zuora Global Support</a> to determine if large file optimization is an option for you.\n',
    })
    .input(v.object({ 'file-id': v.string() })),
  postV1GatewaySettlementPaymentsPaymentIdChargeback: oc
    .route({
      method: 'POST',
      path: '/v1/gateway-settlement/payments/{payment-id}/chargeback',
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reverse a payment',
      description:
        'Sets the Payment status to "Reversed", creates a refund for the amount specified in the request, and returns the Refund object as response.\n',
    })
    .input(v.object({ 'payment-id': v.string() })),
  postV1GatewaySettlementPaymentsPaymentIdReject: oc
    .route({
      method: 'POST',
      path: '/v1/gateway-settlement/payments/{payment-id}/reject',
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reject a payment',
      description:
        'Sets the Payment status to "Rejected", creates a refund for the payment amount, and returns the Refund object as response.\n',
    })
    .input(v.object({ 'payment-id': v.string() })),
  postV1GatewaySettlementPaymentsPaymentIdSettle: oc
    .route({
      method: 'POST',
      path: '/v1/gateway-settlement/payments/{payment-id}/settle',
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Settle a payment',
      description:
        'Sets the Payment status to "Settled" and returns the Payment object as response.\n',
    })
    .input(v.object({ 'payment-id': v.string() })),
  postV1HmacSignatures: oc.route({
    method: 'POST',
    path: '/v1/hmac-signatures',
    tags: ['HMAC Signatures'],
    summary: 'Generate an HMAC signature',
    description:
      'This REST API reference describes how to return unique signature and token values that used to process a CORS enabled API call.\n',
  }),
  getV1Hostedpages: oc
    .route({
      method: 'GET',
      path: '/v1/hostedpages',
      tags: ['Hosted Pages'],
      summary: 'List hosted pages',
      description:
        'Returns the Payment Pages configuration metadata,\nspecifically, page ID, page version, payment method type.\n\nThe following are the version-specific and general REST requests for Payment Pages:\n\n* The request for Payment Pages 1.0 configuration information: `GET <BaseURL>/hostedpages?version=1`\n* The request for Payment Pages 2.0 configuration information: `GET <BaseURL>/hostedpages?version=2`\n* The request for all versions of Payment Pages configuration information: `GET <BaseURL>/hostedpages`\n\n## Notes\nIf you do not have the corresponding tenant setting enabled, e.g., the request `version` parameter set to 2 with the Payment Pages 2.0 setting disabled, you will receive an error.\n',
    })
    .input(v.object({ versionNumber: v.optional(v.string()) })),
  postV1Invoices: oc.route({
    method: 'POST',
    path: '/v1/invoices',
    tags: ['Invoices'],
    summary: 'Create a standalone invoice',
    description:
      '**Note:** This operation is only available if you have Unified Invoicing enabled. The Unified Invoicing feature is in the Early Adopter phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nCreates a standalone invoice for selling physical goods, services or other items on a non-recurring basis to your subscription customers.\n\nTo use this operation, you must have the Create Standalone Invoice and Modify Invoice user permissions. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
  }),
  putV1Invoices: oc.route({
    method: 'PUT',
    path: '/v1/invoices',
    tags: ['Invoices'],
    summary: 'Update invoices',
    description:
      'Updates multiple invoices in batches with one call. \n\n## Limitations \n\nThis operation has the following limitations:\n\n* You can update a maximum of 50 invoices by one call.\n',
  }),
  putV1InvoicesInvoiceId: oc
    .route({
      method: 'PUT',
      path: '/v1/invoices/{invoiceId}',
      tags: ['Invoices'],
      summary: 'Update an invoice',
      description: 'Updates a specific invoice. \n',
    })
    .input(v.object({ invoiceId: v.string() })),
  getV1InvoicesInvoiceIdApplicationParts: oc
    .route({
      method: 'GET',
      path: '/v1/invoices/{invoiceId}/application-parts',
      tags: ['Invoices'],
      summary: 'List all application parts of an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the payments or credit memos that are applied to a specified invoice.\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  postV1InvoicesInvoiceIdCreditmemos: oc
    .route({
      method: 'POST',
      path: '/v1/invoices/{invoiceId}/creditmemos',
      tags: ['Invoices'],
      summary: 'Create a credit memo from an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc credit memo from an invoice.\n\nYou can create a credit memo from an invoice only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nFor a use case of this operation, see [Create credit memo](https://www.zuora.com/developer/api-guides/#Create-credit-memo).\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  postV1InvoicesInvoiceIdDebitmemos: oc
    .route({
      method: 'POST',
      path: '/v1/invoices/{invoiceId}/debitmemos',
      tags: ['Invoices'],
      summary: 'Create a debit memo from an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc debit memo from an invoice.\n\nYou can create a debit memo from an invoice only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  postV1InvoicesInvoiceIdEmails: oc
    .route({
      method: 'POST',
      path: '/v1/invoices/{invoiceId}/emails',
      tags: ['Invoices'],
      summary: 'Email an invoice',
      description:
        'Sends a posted invoice to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Manual Email For Invoice | Manual Email For Invoice** notification before emailing invoices. To include the invoice PDF in the email, select the **Include Invoice PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Invoice Posted Default Email Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The invoices are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  getV1InvoicesInvoiceIdFiles: oc
    .route({
      method: 'GET',
      path: '/v1/invoices/{invoiceId}/files',
      tags: ['Invoices'],
      summary: 'List all files of an invoice',
      description:
        'Retrieves the information about all PDF files of a specified invoice. \n\nInvoice PDF files are returned in reverse chronological order by the value of the `versionNumber` field.\n\n**Note**: This API only retrieves the PDF files that have been generated. If the latest PDF file is being generated, it will not be included in the response.\n\nYou can use the [Query](https://www.zuora.com/developer/api-reference/#operation/Action_POSTquery) action to get the latest PDF file, for example: `"select Body from Invoice where Id = \'2c93808457d787030157e0324aea5158\'"`.\n\nSee [Query an Invoice Body](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/Invoice/Query_an_Invoice_Body_Field) for more information.\n',
    })
    .input(
      v.object({
        invoiceId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  postV1InvoicesInvoiceIdFiles: oc
    .route({
      method: 'POST',
      path: '/v1/invoices/{invoiceId}/files',
      tags: ['Invoices'],
      summary: 'Upload a file for an invoice',
      description:
        'Uploads an externally generated invoice PDF file for an invoice that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Invoice permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one invoice.\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  getV1InvoicesInvoiceIdItems: oc
    .route({
      method: 'GET',
      path: '/v1/invoices/{invoiceId}/items',
      tags: ['Invoices'],
      summary: 'List all items of an invoice',
      description: 'Retrieves the information about all items of a specified invoice. \n',
    })
    .input(
      v.object({
        invoiceId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1InvoicesInvoiceIdItemsItemIdTaxationItems: oc
    .route({
      method: 'GET',
      path: '/v1/invoices/{invoiceId}/items/{itemId}/taxation-items',
      tags: ['Invoices'],
      summary: 'List all taxation items of an invoice item',
      description: 'Retrieves information about the taxation items of a specific invoice item. \n',
    })
    .input(
      v.object({
        invoiceId: v.string(),
        itemId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    ),
  putV1InvoicesInvoiceIdReverse: oc
    .route({
      method: 'PUT',
      path: '/v1/invoices/{invoiceId}/reverse',
      tags: ['Invoices'],
      summary: 'Reverse an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nReverses a posted invoice. \n\n**Restrictions**\n\nYou are not allowed to reverse an invoice if any of the following restrictions is met:\n\n* Payments and credit memos are applied to the invoice.\n* The invoice is split.\n* The invoice is not in Posted status.\n* The total amount of the invoice is less than 0 (a negative invoice).\n* Using Tax Connector for Extension Platform to calculate taxes.\n* An invoice contains more than 2,000 items in total, including invoice items, discount items, and taxation items.\n\nSee [Invoice Reversal](https://knowledgecenter.zuora.com/CB_Billing/IA_Invoices/Reverse_Posted_Invoices) for more information.\n',
    })
    .input(v.object({ invoiceId: v.string() })),
  putV1InvoicesInvoiceIdWriteOff: oc
    .route({
      method: 'PUT',
      path: '/v1/invoices/{invoiceId}/write-off',
      tags: ['Invoices'],
      summary: 'Write off an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWrites off a posted invoice. \n\nBy writing off an invoice, a credit memo is created and applied to the invoice. The generated credit memo items and credit memo taxation items are applied to invoice items and invoice taxation items based on the configured default application rule. If an invoice is written off, the balance of each invoice item and invoice taxation item must be zero.\n\nIf you set the **Create credit memos mirroring invoice items billing rule** to **Yes**, you can write off an invoice even if all its items have zero balance.\n\n**Restrictions**\n\nYou cannot write off an invoice if any of the following restrictions is met:\n\n* The balance of an invoice has been changed before Invoice Settlement is enabled.\n\n  For example, before Invoice Settlement is enabled, any credit balance adjustments, invoice item adjustments, or invoice adjustments have been applied to an invoice.\n\n* An invoice contains more than 2,000 items in total, including invoice items, discount items, and taxation items.\n\nSee [Invoice Write-off](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/IA_Invoices/Invoice_Write-Off) for more information.        \n',
    })
    .input(v.object({ invoiceId: v.string() })),
  postV1JournalEntries: oc.route({
    method: 'POST',
    path: '/v1/journal-entries',
    tags: ['Summary Journal Entries'],
    summary: 'Create a summary journal entry',
    description:
      'This REST API reference describes how to manually create a summary journal entry. Request and response field descriptions and sample code are provided.\n## Requirements\n1.The sum of debits must equal the sum of credits in the summary journal entry.\n\n2.The following applies only if you use foreign currency conversion:\n  * If you have configured Aggregate transactions with different currencies during a Journal Run to "Yes", the value of the **currency** field must be the same as your tenant\'s home currency. That is, you must create journal entries using your home currency.\n  * All journal entries in an accounting period must either all be aggregated or all be unaggregated. You cannot have a mix of aggregated and unaggregated journal entries in the same accounting period.\n',
  }),
  getV1JournalEntriesJournalRunsJrNumber: oc
    .route({
      method: 'GET',
      path: '/v1/journal-entries/journal-runs/{jr-number}',
      tags: ['Summary Journal Entries'],
      summary: 'List all summary journal entries in a journal run',
      description:
        '\nThis REST API reference describes how to retrieve information about all summary journal entries in a journal run.\n',
    })
    .input(
      v.object({
        'jr-number': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  getV1JournalEntriesJeNumber: oc
    .route({
      method: 'GET',
      path: '/v1/journal-entries/{je-number}',
      tags: ['Summary Journal Entries'],
      summary: 'Retrieve a summary journal entry',
      description:
        'This REST API reference describes how to get information about a summary journal entry by its journal entry number.\n',
    })
    .input(v.object({ 'je-number': v.string() })),
  deleteV1JournalEntriesJeNumber: oc
    .route({
      method: 'DELETE',
      path: '/v1/journal-entries/{je-number}',
      tags: ['Summary Journal Entries'],
      summary: 'Delete a summary journal entry',
      description:
        'This reference describes how to delete a summary journal entry using the REST API.\n\nYou must have the "Delete Cancelled Journal Entry" user permission enabled to delete summary journal entries.\n\nA summary journal entry must be canceled before it can be deleted.\n',
    })
    .input(v.object({ 'je-number': v.string() })),
  putV1JournalEntriesJeNumberBasicInformation: oc
    .route({
      method: 'PUT',
      path: '/v1/journal-entries/{je-number}/basic-information',
      tags: ['Summary Journal Entries'],
      summary: 'Update a summary journal entry',
      description:
        '\nThis REST API reference describes how to update the basic information of a summary journal entry. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'je-number': v.string() })),
  putV1JournalEntriesJeNumberCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/journal-entries/{je-number}/cancel',
      tags: ['Summary Journal Entries'],
      summary: 'Cancel a summary journal entry',
      description:
        '\nThis reference describes how to cancel a summary journal entry using the REST API.\n    \nYou must have the "Cancel Journal Entry" user permission enabled to cancel summary journal entries.\n    \nA summary journal entry cannot be canceled if its Transferred to Accounting status is "Yes" or "Processing".\n',
    })
    .input(v.object({ 'je-number': v.string() })),
  postV1JournalRuns: oc.route({
    method: 'POST',
    path: '/v1/journal-runs',
    tags: ['Journal Runs'],
    summary: 'Create a journal run',
    description:
      'This REST API reference describes how to create a journal run. Request and response field descriptions and sample code are provided.\n',
  }),
  getV1JournalRunsJrNumber: oc
    .route({
      method: 'GET',
      path: '/v1/journal-runs/{jr-number}',
      tags: ['Journal Runs'],
      summary: 'Retrieve a journal run',
      description:
        'This REST API reference describes how to get information about a journal run. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'jr-number': v.string() })),
  deleteV1JournalRunsJrNumber: oc
    .route({
      method: 'DELETE',
      path: '/v1/journal-runs/{jr-number}',
      tags: ['Journal Runs'],
      summary: 'Delete a journal run',
      description:
        'This reference describes how to delete a journal run using the REST API.\n                      \n You can only delete journal runs that have already been canceled.\n                      \n You must have the "Delete Cancelled Journal Run" Zuora Finance user permission enabled to delete journal runs.\n',
    })
    .input(v.object({ 'jr-number': v.string() })),
  putV1JournalRunsJrNumberCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/journal-runs/{jr-number}/cancel',
      tags: ['Journal Runs'],
      summary: 'Cancel a journal run',
      description:
        'This reference describes how to cancel a journal run using the REST API.\n          \nThe summary journal entries in the journal run are canceled asynchronously. See the "Example" section below for details.\n          \nYou must have the "Cancel Journal Run" Zuora Finance user permission enabled to cancel journal runs.\n\n## Notes\nWhen you cancel a journal run, the summary journal entries associated with that journal run are canceled asynchronously. A response of `{ "success": true }` means only that the specified journal run has a status of "Pending", "Error", or "Completed" and therefore can be canceled, but does not mean that the whole journal run was successfully canceled.\n\nFor example, let\'s say you want to cancel journal run JR-00000075. The journal run status is "Completed" and it contains ten journal entries. One of the journal entries has its Transferred to Accounting status set to "Yes", meaning that the entry cannot be canceled. The workflow might go as follows:\n1. You make an API call to cancel the journal run.\n2. The journal run status is "Completed", so you receive a response of `{ "success": true }`.\n3. Zuora begins asynchronously canceling journal entries associated with the journal run. The journal entry whose Transferred to Accounting status is "Yes" fails to be canceled. The cancelation process continues, and the other journal entries are successfully canceled.\n4. The journal run status remains as "Completed". The status does not change to "Canceled" because the journal run still contains a journey entry that is not canceled.\n',
    })
    .input(v.object({ 'jr-number': v.string() })),
  getV1NotificationHistoryCallout: oc
    .route({
      method: 'GET',
      path: '/v1/notification-history/callout',
      tags: ['Notifications'],
      summary: 'List callout notification histories',
      description: 'Describes how to get a notification history for callouts.\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventCategory: v.optional(v.string()),
        includeResponseContent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getV1NotificationHistoryEmail: oc
    .route({
      method: 'GET',
      path: '/v1/notification-history/email',
      tags: ['Notifications'],
      summary: 'List email notification histories',
      description:
        'Describes how to get a notification history for notification emails.\n\n\n## Notes\nRequest parameters and their values may be appended with a "?" following the HTTPS GET request.  Additional request parameter are separated by "&". \n\nFor example:\n\n`GET https://rest.zuora.com/v1/notification-history/email?startTime=2015-01-12T00:00:00&endTime=2015-01-15T00:00:00&failedOnly=false&eventCategory=1000&pageSize=1`\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventCategory: v.optional(v.string()),
      }),
    ),
  postV1ObjectAccount: oc
    .route({
      method: 'POST',
      path: '/v1/object/account',
      tags: ['Accounts'],
      summary: 'CRUD: Create an account',
      description:
        'Creates an account without creating any associated objects such as subscriptions.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectAccountId: oc
    .route({
      method: 'GET',
      path: '/v1/object/account/{id}',
      tags: ['Accounts'],
      summary: 'CRUD: Retrieve an account',
      description: 'Retrieves the information about one specific account.\n',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectAccountId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/account/{id}',
      tags: ['Accounts'],
      summary: 'CRUD: Update an account',
      description: 'Updates an account.\n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectAccountId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/account/{id}',
      tags: ['Accounts'],
      summary: 'CRUD: Delete an account',
      description:
        'Deletes a specific account asynchronously. \n\n**Note:** When [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) is enabled, before deleting a customer account, you must delete all related orders and subscriptions where this account has been referenced as a subscription owner or invoice owner.\n',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectAmendmentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/amendment/{id}',
      tags: ['Amendments'],
      summary: 'CRUD: Retrieve an amendment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectAmendmentId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/amendment/{id}',
      tags: ['Amendments'],
      summary: 'CRUD: Update an amendment',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectAmendmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/amendment/{id}',
      tags: ['Amendments'],
      summary: 'CRUD: Delete an amendment',
      description:
        '\nInvoiced amendments cannot usually be deleted. One exception to this rule is auto-renew amendments. You can delete the last auto-renew amendment even if an invoice has been generated.\n',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectBillRun: oc
    .route({
      method: 'POST',
      path: '/v1/object/bill-run',
      tags: ['Bill Run'],
      summary: 'CRUD: Create a bill run',
      description:
        'Creates an ad hoc bill run or a single account or multiple customer accounts.\n\nWhen creating a single account ad hoc bill run, your request must include `AccountId` and must not include `Batch` or `BillCycleDay`. \n\nIf more than 500 bill runs created by using this operation are in Pending status, no more bill runs can be created by using this operation.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectBillRunId: oc
    .route({
      method: 'GET',
      path: '/v1/object/bill-run/{id}',
      tags: ['Bill Run'],
      summary: 'CRUD: Retrieve a bill run',
      description:
        'Retrieves information about a bill run. \n\n\nBusiness operations depending on the completion of the bill run will not be available while the bill run query returns `PostInProgress`. Upon completion of the bill run, a query will return `Posted`.\n',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectBillRunId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/bill-run/{id}',
      tags: ['Bill Run'],
      summary: 'CRUD: Post or cancel a bill run',
      description:
        'Posts or cancels a bill run. \n\n\n## Post a Bill Run\n\nPosting a bill run is an asynchronous operation. To post a bill run, the current bill run must have a status of `Completed`.\n\nWhen a bill run is posted, its status is changed to `PostInProgress`. Once all invoices for this bill run are posted then its status is changed to `Posted`.   \n\nWhen you post a bill run and query the status of a bill run, you will get one of the following results `PostInProgress`, `Completed`, or `Posted`. If all invoices in the bill run are posted, then the status of the bill run is `Posted`. If one or more invoices fail to post, the status will change back to `Completed` and you will need to post the bill run again.\n\n## Cancel a Bill Run\n\nCanceling a bill run is an asynchronous operation. When canceling a bill run, the logic is the same as when using the UI to cancel a bill run. You need to provide the `BillRunId`, and set the Status to `Canceled`. \n\nWhen canceling a bill run, consider the following:\n\n* Canceling a bill run with a `Completed` status.\n  * Only the current bill run will be canceled.\n* Canceling a bill run with a `Pending` status.\n  * When canceling an Ad-hoc bill run, only the current bill run will be canceled.\n  * When canceling a scheduled bill, all scheduled bill runs will be canceled.\n\nThe Cancel operation may not be successful. Its success depends on its current business validation. Only a bill run that has no posted invoices can be canceled. If any posted invoices belong to the bill run then an invalid value exception will be thrown with the message, "The Bill Run cannot be Cancelled, There are Posted invoices."\n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectBillRunId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/bill-run/{id}',
      tags: ['Bill Run'],
      summary: 'CRUD: Delete a bill run',
      description:
        'Deletes a bill run. \n\n\nWhen deleting a bill run, the logic is the same as when using the UI to delete a bill run. The only required parameter is `BillRunId`. The Status for the bill run must be `Canceled` in order to delete a bill run.\n',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectCommunicationProfileId: oc
    .route({
      method: 'GET',
      path: '/v1/object/communication-profile/{id}',
      tags: ['Communication Profiles'],
      summary: 'CRUD: Retrieve a communication profile',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  postV1ObjectContact: oc
    .route({
      method: 'POST',
      path: '/v1/object/contact',
      tags: ['Contacts'],
      summary: 'CRUD: Create a contact',
      description: 'Creates a contact for a specified account.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectContactId: oc
    .route({
      method: 'GET',
      path: '/v1/object/contact/{id}',
      tags: ['Contacts'],
      summary: 'CRUD: Retrieve a contact',
      description: 'Retrieves detailed information about a specific contact.\n',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectContactId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/contact/{id}',
      tags: ['Contacts'],
      summary: 'CRUD: Update a contact',
      description:
        'Updates a contact for a specified account.\n\nYou can update contacts for cancelled accounts.\n\nFor a use case of this operation, see [Edit the contact information for an account](https://www.zuora.com/developer/api-guides/#Edit-the-contact-information-for-an-account).\n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectContactId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/contact/{id}',
      tags: ['Contacts'],
      summary: 'CRUD: Delete a contact',
      description: 'Deletes a contact.\n',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectCreditBalanceAdjustment: oc
    .route({
      method: 'POST',
      path: '/v1/object/credit-balance-adjustment',
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Create a credit balance adjustment',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectCreditBalanceAdjustmentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/credit-balance-adjustment/{id}',
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Retrieve a credit balance adjustment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectCreditBalanceAdjustmentId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/credit-balance-adjustment/{id}',
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Update a credit balance adjustment',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ObjectExport: oc
    .route({
      method: 'POST',
      path: '/v1/object/export',
      tags: ['Exports'],
      summary: 'CRUD: Create an export',
      description:
        'Use this operation to create a data source export. After you have created a data source export, use [CRUD: Retrieve an export](https://www.zuora.com/developer/api-reference/#operation/Object_GETExport) to check the status of the data source export and access the exported data.\n\n## Limits\n\nZuora system enforces the following limits on data source exports:\n\n* The maximum processing time per export is 3 hours. If an export is executed for longer than 3 hours, it will be killed automatically.\n* The maximum number of concurrent exports is 50 per tenant. Exports in `Pending` and `Processing` status are counted towards the concurrent export limit. Zuora system will reject the subsequent data source export requests once the concurrent export limit is reached.\n\nWhen you export data from Zuora, each exported file is available for download for 7 days. Data source exports (Export objects) older than 90 days are automatically deleted.\n\n**Note:** This operation supports the [Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) query language. However, this operation does not support some data sources, objects, and fields in Export ZOQL queries. For full compatibility with Export ZOQL, Zuora recommends that you use the [AQuA API](https://knowledgecenter.zuora.com/DC_Developers/T_Aggregate_Query_API) instead of this operation.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectExportId: oc
    .route({
      method: 'GET',
      path: '/v1/object/export/{id}',
      tags: ['Exports'],
      summary: 'CRUD: Retrieve an export',
      description:
        'Use this operation to check the status of a data source export and access the exported data.\n\nWhen you export data from Zuora, each exported file is available for download for 7 days. Data source exports (Export objects) older than 90 days are automatically deleted.\n',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  postV1ObjectFeature: oc
    .route({
      method: 'POST',
      path: '/v1/object/feature',
      tags: ['Features'],
      summary: 'CRUD: Create a feature',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectFeatureId: oc
    .route({
      method: 'GET',
      path: '/v1/object/feature/{id}',
      tags: ['Features'],
      summary: 'CRUD: Retrieve a feature',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectFeatureId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/feature/{id}',
      tags: ['Features'],
      summary: 'CRUD: Update a feature',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/feature/{id}',
      tags: ['Features'],
      summary: 'CRUD: Delete a feature',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectImport: oc
    .route({
      method: 'POST',
      path: '/v1/object/import',
      tags: ['Imports'],
      summary: 'CRUD: Create an import',
      description: 'Creates a data import.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectImportId: oc
    .route({
      method: 'GET',
      path: '/v1/object/import/{id}',
      tags: ['Imports'],
      summary: 'CRUD: Retrieve an import',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  postV1ObjectInvoiceAdjustment: oc
    .route({
      method: 'POST',
      path: '/v1/object/invoice-adjustment',
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Create an invoice adjustment',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectInvoiceAdjustmentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-adjustment/{id}',
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Retrieve an invoice adjustment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectInvoiceAdjustmentId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/invoice-adjustment/{id}',
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Update an invoice adjustment',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectInvoiceAdjustmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/invoice-adjustment/{id}',
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Delete an invoice adjustment',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectInvoiceItemAdjustmentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-item-adjustment/{id}',
      tags: ['Invoice Item Adjustments'],
      summary: 'CRUD: Retrieve an invoice item adjustment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  deleteV1ObjectInvoiceItemAdjustmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/invoice-item-adjustment/{id}',
      tags: ['Invoice Item Adjustments'],
      summary: 'CRUD: Delete an invoice item adjustment',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-item/{id}',
      tags: ['Invoice Items'],
      summary: 'CRUD: Retrieve an invoice item',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  postV1ObjectInvoicePayment: oc
    .route({
      method: 'POST',
      path: '/v1/object/invoice-payment',
      tags: ['Invoice Payments'],
      summary: 'CRUD: Create an invoice payment',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectInvoicePaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-payment/{id}',
      tags: ['Invoice Payments'],
      summary: 'CRUD: Retrieve an invoice payment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectInvoicePaymentId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/invoice-payment/{id}',
      tags: ['Invoice Payments'],
      summary: 'CRUD: Update an invoice payment',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectInvoiceSplitItemId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-split-item/{id}',
      tags: ['Invoice Split Items'],
      summary: 'CRUD: Retrieve an invoice split item',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectInvoiceSplitId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice-split/{id}',
      tags: ['Invoice Splits'],
      summary: 'CRUD: Retrieve an invoice split',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v1/object/invoice/{id}',
      tags: ['Invoices'],
      summary: 'CRUD: Retrieve an invoice',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectInvoiceId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/invoice/{id}',
      tags: ['Invoices'],
      summary: 'CRUD: Update an invoice',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/invoice/{id}',
      tags: ['Invoices'],
      summary: 'CRUD: Delete an invoice',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectPayment: oc
    .route({
      method: 'POST',
      path: '/v1/object/payment',
      tags: ['Payments'],
      summary: 'CRUD: Create a payment',
      description: 'Creates a payment for one or multiple invoices.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ObjectPaymentMethod: oc
    .route({
      method: 'POST',
      path: '/v1/object/payment-method',
      tags: ['Payment Methods'],
      summary: 'CRUD: Create a payment method',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectPaymentMethodSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1/object/payment-method-snapshot/{id}',
      tags: ['Payment Method Snapshots'],
      summary: 'CRUD: Retrieve a payment method snapshot',
      description:
        'This REST API reference describes how to retrieve a Payment Method Snapshot.\n\nA Payment Method Snapshot is a copy of the particular Payment Method used in a transaction. If the Payment Method is deleted, the Payment Method Snapshot continues to retain the data used in each of the past transactions.\n\n## Notes\nThe following Payment Method fields are not available in Payment Method Snapshots:\n\n* `Active`\n* `AchAddress1`\n* `AchAddress2`\n* `CreatedById`\n* `CreatedDate`\n* `UpdatedById`\n* `UpdatedDate`\n\nThe Payment Method Snapshot field `PaymentMethodId` is not available in Payment Methods.\n',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectPaymentMethodTransactionLogId: oc
    .route({
      method: 'GET',
      path: '/v1/object/payment-method-transaction-log/{id}',
      tags: ['Payment Method Transaction Logs'],
      summary: 'CRUD: Retrieve a payment method transaction log',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/v1/object/payment-method/{id}',
      tags: ['Payment Methods'],
      summary: 'CRUD: Retrieve a payment method',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectPaymentMethodId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/payment-method/{id}',
      tags: ['Payment Methods'],
      summary: 'CRUD: Update a payment method',
      description:
        'For a use case of this operation, see [Configure Payment Methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/payment-method/{id}',
      tags: ['Payment Methods'],
      summary: 'CRUD: Delete a payment method',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectPaymentTransactionLogId: oc
    .route({
      method: 'GET',
      path: '/v1/object/payment-transaction-log/{id}',
      tags: ['Payment Transaction Logs'],
      summary: 'CRUD: Retrieve a payment transaction log',
      description: 'Retrieves information about a specific payment transaction log.\n',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectPaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/payment/{id}',
      tags: ['Payments'],
      summary: 'CRUD: Retrieve a payment',
      description: 'Retrieves the information about one specific payment. \n',
    })
    .input(v.object({ id: v.string() })),
  putV1ObjectPaymentId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/payment/{id}',
      tags: ['Payments'],
      summary: 'CRUD: Update a payment',
      description: 'Updates a payment. \n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/payment/{id}',
      tags: ['Payments'],
      summary: 'CRUD: Delete a payment',
      description: 'Deletes a payment. Only payments with the Cancelled status can be deleted. \n',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectProduct: oc
    .route({
      method: 'POST',
      path: '/v1/object/product',
      tags: ['Products'],
      summary: 'CRUD: Create a product',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectProductFeatureId: oc
    .route({
      method: 'GET',
      path: '/v1/object/product-feature/{id}',
      tags: ['Product Features'],
      summary: 'CRUD: Retrieve a product feature',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  deleteV1ObjectProductFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/product-feature/{id}',
      tags: ['Product Features'],
      summary: 'CRUD: Delete a product feature',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectProductRatePlan: oc
    .route({
      method: 'POST',
      path: '/v1/object/product-rate-plan',
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Create a product rate plan',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1ObjectProductRatePlanCharge: oc
    .route({
      method: 'POST',
      path: '/v1/object/product-rate-plan-charge',
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Create a product rate plan charge',
      description:
        'Creates a product rate plan charge for a specified rate plan charge. \n\nProduct rate plan charges can be of three types, one-time fees, recurring fees, and usage fees. \n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectProductRatePlanChargeTierId: oc
    .route({
      method: 'GET',
      path: '/v1/object/product-rate-plan-charge-tier/{id}',
      tags: ['Product Rate Plan Charge Tiers'],
      summary: 'CRUD: Retrieve a product rate plan charge tier',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectProductRatePlanChargeTierId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/product-rate-plan-charge-tier/{id}',
      tags: ['Product Rate Plan Charge Tiers'],
      summary: 'CRUD: Update a product rate plan charge tier',
      description:
        'Updates the price of a product rate plan charge tier.\n\nTo make other updates to product rate plan charge tiers, use [CRUD: Update a product rate plan charge](https://www.zuora.com/developer/api-reference/#operation/Object_PUTProductRatePlanCharge) and specify `ProductRatePlanChargeTierData` in the request body.\n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectProductRatePlanChargeId: oc
    .route({
      method: 'GET',
      path: '/v1/object/product-rate-plan-charge/{id}',
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Retrieve a product rate plan charge',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectProductRatePlanChargeId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/product-rate-plan-charge/{id}',
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Update a product rate plan charge',
      description: 'Updates the information about a product rate plan charge.\n',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectProductRatePlanChargeId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/product-rate-plan-charge/{id}',
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Delete a product rate plan charge',
      description: 'Deletes a product rate plan charge.\n',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectProductRatePlanId: oc
    .route({
      method: 'GET',
      path: '/v1/object/product-rate-plan/{id}',
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Retrieve a product rate plan',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectProductRatePlanId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/product-rate-plan/{id}',
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Update a product rate plan',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectProductRatePlanId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/product-rate-plan/{id}',
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Delete a product rate plan',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectProductId: oc
    .route({
      method: 'GET',
      path: '/v1/object/product/{id}',
      tags: ['Products'],
      summary: 'CRUD: Retrieve a product',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectProductId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/product/{id}',
      tags: ['Products'],
      summary: 'CRUD: Update a product',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectProductId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/product/{id}',
      tags: ['Products'],
      summary: 'CRUD: Delete a product',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectRatePlanChargeTierId: oc
    .route({
      method: 'GET',
      path: '/v1/object/rate-plan-charge-tier/{id}',
      tags: ['Rate Plan Charge Tiers'],
      summary: 'CRUD: Retrieve a rate plan charge tier',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectRatePlanChargeId: oc
    .route({
      method: 'GET',
      path: '/v1/object/rate-plan-charge/{id}',
      tags: ['Rate Plan Charges'],
      summary: 'CRUD: Retrieve a rate plan charge',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectRatePlanChargeId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/rate-plan-charge/{id}',
      tags: ['Rate Plan Charges'],
      summary: 'CRUD: Update a rate plan charge',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectRatePlanId: oc
    .route({
      method: 'GET',
      path: '/v1/object/rate-plan/{id}',
      tags: ['Rate Plans'],
      summary: 'CRUD: Retrieve a rate plan',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  postV1ObjectRefund: oc
    .route({
      method: 'POST',
      path: '/v1/object/refund',
      tags: ['Refunds'],
      summary: 'CRUD: Create a refund',
      description:
        'Creates a refund. \n\nIf you have the Invoice Settlement feature enabled, you can use this operation to unapply the payment from an invoice or multiple invoices, and refund the payment. \n\nIf the unapplied payment is left in the following scenarios, you have to reapply the unapplied payment to the original invoices:\n\n- An electronic refund in Processing status is handled to change to Error. An unapplied payment is left. \n- An electronic refund gets to Error, and payment reapplying fails due to the concurrent issue. \n- The refund canceling operation updates the status of a refund from Processed to Canceled. When it is successful, an unapplied payment is left.\n',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectRefundInvoicePaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/object/refund-invoice-payment/{id}',
      tags: ['Refund Invoice Payments'],
      summary: 'CRUD: Retrieve a refund invoice payment',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectRefundTransactionLogId: oc
    .route({
      method: 'GET',
      path: '/v1/object/refund-transaction-log/{id}',
      tags: ['Refund Transaction Logs'],
      summary: 'CRUD: Retrieve a refund transaction log',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectRefundId: oc
    .route({
      method: 'GET',
      path: '/v1/object/refund/{id}',
      tags: ['Refunds'],
      summary: 'CRUD: Retrieve a refund',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectRefundId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/refund/{id}',
      tags: ['Refunds'],
      summary: 'CRUD: Update a refund',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectRefundId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/refund/{id}',
      tags: ['Refunds'],
      summary: 'CRUD: Delete a refund',
    })
    .input(v.object({ id: v.string() })),
  getV1ObjectSubscriptionProductFeatureId: oc
    .route({
      method: 'GET',
      path: '/v1/object/subscription-product-feature/{id}',
      tags: ['Subscription Product Features'],
      summary: 'CRUD: Retrieve a subscription product feature',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  getV1ObjectSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v1/object/subscription/{id}',
      tags: ['Subscriptions'],
      summary: 'CRUD: Retrieve a subscription',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/subscription/{id}',
      tags: ['Subscriptions'],
      summary: 'CRUD: Update a subscription',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/subscription/{id}',
      tags: ['Subscriptions'],
      summary: 'CRUD: Delete a subscription',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectTaxationItem: oc
    .route({
      method: 'POST',
      path: '/v1/object/taxation-item',
      tags: ['Taxation Items'],
      summary: 'CRUD: Create a taxation item',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectTaxationItemId: oc
    .route({
      method: 'GET',
      path: '/v1/object/taxation-item/{id}',
      tags: ['Taxation Items'],
      summary: 'CRUD: Retrieve a taxation item',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectTaxationItemId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/taxation-item/{id}',
      tags: ['Taxation Items'],
      summary: 'CRUD: Update a taxation item',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectTaxationItemId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/taxation-item/{id}',
      tags: ['Taxation Items'],
      summary: 'CRUD: Delete a taxation item',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectUnitOfMeasure: oc
    .route({
      method: 'POST',
      path: '/v1/object/unit-of-measure',
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Create a unit of measure',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectUnitOfMeasureId: oc
    .route({
      method: 'GET',
      path: '/v1/object/unit-of-measure/{id}',
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Retrieve a unit of measure',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectUnitOfMeasureId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/unit-of-measure/{id}',
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Update a unit of measure',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectUnitOfMeasureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/unit-of-measure/{id}',
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Delete a unit of measure',
    })
    .input(v.object({ id: v.string() })),
  postV1ObjectUsage: oc
    .route({
      method: 'POST',
      path: '/v1/object/usage',
      tags: ['Usage'],
      summary: 'CRUD: Create a usage record',
    })
    .input(
      v.object({
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1ObjectUsageId: oc
    .route({
      method: 'GET',
      path: '/v1/object/usage/{id}',
      tags: ['Usage'],
      summary: 'CRUD: Retrieve a usage record',
    })
    .input(v.object({ id: v.string(), fields: v.optional(v.string()) })),
  putV1ObjectUsageId: oc
    .route({
      method: 'PUT',
      path: '/v1/object/usage/{id}',
      tags: ['Usage'],
      summary: 'CRUD: Update a usage record',
    })
    .input(
      v.object({
        id: v.string(),
        rejectUnknownFields: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteV1ObjectUsageId: oc
    .route({
      method: 'DELETE',
      path: '/v1/object/usage/{id}',
      tags: ['Usage'],
      summary: 'CRUD: Delete a usage record',
    })
    .input(v.object({ id: v.string() })),
  postV1OperationsBillingPreview: oc.route({
    method: 'POST',
    path: '/v1/operations/billing-preview',
    tags: ['Operations'],
    summary: 'Generate a billing preview',
    description:
      "**Note:** The Billing Preview feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\n\nGenerates a preview of future invoice items for one customer account. Use the BillingPreview call to calculate how much a single customer will be invoiced from the most recent invoice to a specific end of term date in the future.\n\nAdditionally, you can use the BillingPreview service to access real-time data on an individual customer's usage consumption. \n\nThe BillingPreview call does not calculate taxes for charges in the subscription.\n\nIf you have the Invoice Settlement feature enabled, you can also generate a preview of future credit memo items for one customer account. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n",
  }),
  postV1OperationsInvoiceCollect: oc.route({
    method: 'POST',
    path: '/v1/operations/invoice-collect',
    tags: ['Operations'],
    summary: 'Invoice and collect',
    description:
      "Generates and posts invoices and credit memos and collects payments for posted invoices. Credit memos are only available if you have the Invoice Settlement feature enabled and negative charges exist. Credit memos will not be applied to invoices. If draft invoices and credit memos exist when you run this operation, this operation will post the invoices and credit memos. Note that draft credit memos created from an invoice or a product rate plan charge will not be posted.\n\nYou can use this operation to generate invoices and collect payments on the posted invoices,\n or else simply collect payment on a specified existing\ninvoice. The customer's default payment method is used, and the full\namount due is collected. The operation depends on the parameters you\nspecify.\n\n- To generate one or more new invoices for that customer and collect\npayment on the generated and other unpaid invoice(s), leave the **invoiceId** field empty. \n\n- To collect payment on an existing invoice, specify the invoice ID. \n\n\nThe operation is atomic; if any part is unsuccessful, the entire\noperation is rolled back.\n\nWhen an error occurs, gateway reason codes and error messages are returned the error response of this operation. The following items are some gateway response code examples.\n\n- Orbital: `05 Do Not Honor`; `14 Invalid Credit Card Number`\n- Vantiv: `301 Invalid Account Number`; `304 Lost/Stolen Card`  \n- CyberSource2: `202 Expired card`; `231 Invalid account number`\n\nFor more reason code information, see the corresponding payment gateway documentation. \n\n\n## Notes\n\nTimeouts may occur when using this method on an account that\nhas an extremely high number of subscriptions.\n",
  }),
  postV1OrderLineItemsBulk: oc.route({
    method: 'POST',
    path: '/v1/order-line-items/bulk',
    tags: ['Order Line Items'],
    summary: 'Update order line items',
    description:
      '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nBulk-updates multiple order line items. You can also choose to generate an invoice for these updated order line items.\n\nThe maximum number of order line items allowable to update in a call is 100.          \n',
  }),
  getV1OrderLineItemsItemId: oc
    .route({
      method: 'GET',
      path: '/v1/order-line-items/{itemId}',
      tags: ['Order Line Items'],
      summary: 'Retrieve an order line item',
      description:
        '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about a specified order line item.\n',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putV1OrderLineItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/v1/order-line-items/{itemId}',
      tags: ['Order Line Items'],
      summary: 'Update an order line item',
      description:
        '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates a specified order line item.\n',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1Orders: oc
    .route({
      method: 'GET',
      path: '/v1/orders',
      tags: ['Orders'],
      summary: 'List orders',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n\nRetrieves information about all orders in your tenant. By default, it returns the first page of the orders. \n',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
  postV1Orders: oc
    .route({
      method: 'POST',
      path: '/v1/orders',
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nYou can use this operation to create subscriptions and make changes to subscriptions by creating orders. You can also use this operation to create order line items by creating orders. The following tutorials demonstrate how to use this operation:\n\n * [Create a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/A_Create_a_Subscription)\n * [Add a Product to a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/A_Add_a_Product_to_a_Subscription)\n * [Create a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/B_Create_a_Ramp_Deal)\n * [Add a Product Mid-Interval Update on a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/E_Update_a_Product_in_a_Ramp_Deal)\n * [Add a Product in a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/C_Add_a_Product_in_a_Ramp_Deal)\n * [Change the Terms and Conditions of a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/D_Change_the_Terms_and_Conditions_of_a_Ramp_Deal_and_Update_the_Ramp)\n * [Change the Owner of a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Change_the_Owner_of_a_Subscription)\n * [Change the Terms and Conditions of a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Change_the_Terms_and_Conditions_of_a_Subscription)\n * [Renew a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Renew_a_Subscription)\n * [Renew a Subscription and Upgrade a Product](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Renew_a_Subscription_and_Upgrade_a_Product)\n * [Replace a Product in a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Replace_a_Product_in_a_Subscription)\n * [Update a Product in a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Update_a_Product_in_a_Subscription)\n * [Cancel a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/D_Cancel_a_Subscription)\n * [Remove a Product from a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/D_Remove_a_Product_from_a_Subscription)\n * [Create an order line item](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/Create_an_order_line_item)\n * [Create an order line item with a new subscription](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/Create_an_order_line_item_with_a_new_subscription)\n\nYou can also see the [API Guides](https://www.zuora.com/developer/api-guides/) for more use cases of the "Create an order" operation.\n\nCreating a draft order is currently not supported. See [Known Limitations in Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/C_Known_Limitations_in_Orders) for additional limitations.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).        \n\n**Note:** When you are to suspend a subcription (via the `suspend` order action), if in the same "Create an order" call you are to perform other subsequent order actions on the supscription to suspend, you must first resume the subscription (via a `resume` order action). \n\n**Note:** When using this operation to create an account, create a subscription, run billing, and collect payment in a single call, if any error occurs during the call, such as a payment processing failure and a tax engine failure, then all the other steps will be rolled back. This means that the invoice will not be generated, the subscription will not be created, and the account will not be created.\n',
    })
    .input(
      v.object({
        returnIds: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getV1OrdersInvoiceOwnerAccountNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/invoiceOwner/{accountNumber}',
      tags: ['Orders'],
      summary: 'List orders of an invoice owner',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified invoice owner.\n',
    })
    .input(
      v.object({
        accountNumber: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
  postV1OrdersPreview: oc.route({
    method: 'POST',
    path: '/v1/orders/preview',
    tags: ['Orders'],
    summary: 'Preview an order',
    description:
      '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).        \n\nRetrieves the preview of the charge metrics and invoice items of a specified order. Preview for subscriptions and order line items are both supported. This operation is only an order preview and no order is created.  \n\nSee [Preview a Subscription Creation Order](https://www.zuora.com/developer/api-guides/#Create-a-subscription-for-a-new-customer) for a use case of the "Preview an order" operation.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
  }),
  getV1OrdersSubscriptionSubscriptionNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/subscription/{subscriptionNumber}',
      tags: ['Orders'],
      summary: 'List orders by subscription number',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified subscription. Any orders containing the changes on the specified subscription are returned.\n',
    })
    .input(
      v.object({
        subscriptionNumber: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
  getV1OrdersSubscriptionOwnerAccountNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/subscriptionOwner/{accountNumber}',
      tags: ['Orders'],
      summary: 'List orders of a subscription owner',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified subscription owner. Any orders containing the changes on the subscriptions owned by this account are returned.\n',
    })
    .input(
      v.object({
        accountNumber: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
  getV1OrdersTermSubscriptionNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/term/{subscriptionNumber}',
      tags: ['Orders'],
      summary: 'List subscription terms',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\nRetrieves the terms of the specified subscription.\n',
    })
    .input(
      v.object({
        subscriptionNumber: v.string(),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1OrdersOrderNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/{orderNumber}',
      tags: ['Orders'],
      summary: 'Retrieve an order',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n        \nRetrieves the detailed information about a specified order.\n',
    })
    .input(v.object({ orderNumber: v.string() })),
  deleteV1OrdersOrderNumber: oc
    .route({
      method: 'DELETE',
      path: '/v1/orders/{orderNumber}',
      tags: ['Orders'],
      summary: 'Delete an order',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n       \nDeletes a specified order. \n\n* All the subscriptions changed by this order are deleted. After the deletion, the subscriptions are rolled back to the previous version. \n\n* All the order line items created in this order are deleted.\n\nYou are not allowed to delete an order if the charges that are affected by this order are invoiced.\n',
    })
    .input(v.object({ orderNumber: v.string() })),
  putV1OrdersOrderNumberCustomFields: oc
    .route({
      method: 'PUT',
      path: '/v1/orders/{orderNumber}/customFields',
      tags: ['Orders'],
      summary: 'Update order custom fields',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** To update the custom fields of an order line item, you must use the "Update an order line item" or "Update order line items" operation.\n\nUpdates the custom fields of a specified order.\n',
    })
    .input(v.object({ orderNumber: v.string() })),
  getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber: oc
    .route({
      method: 'GET',
      path: '/v1/orders/{orderNumber}/evergreenMetrics/{subscriptionNumber}',
      tags: ['Orders'],
      summary: 'List order metrics for an evergreen subscription',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** As of Zuora Billing Release 306, Zuora has upgraded the methodologies for calculating metrics in [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders). The new methodologies are reflected in the following Order Delta Metrics objects. \n* [Order Delta Mrr](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Mrr)\n* [Order Delta Tcv](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Tcv)\n* [Order Delta Tcb](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Tcb)\n\nIt is recommended that all customers use the new [Order Delta Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/AA_Overview_of_Order_Delta_Metrics). If you are an existing [Order Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders/Key_Metrics_for_Orders) customer and want to migrate to Order Delta Metrics, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nWhereas new customers, and existing customers not currently on [Order Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders/Key_Metrics_for_Orders), will no longer have access to Order Metrics, existing customers currently using Order Metrics will continue to be supported.\n\n**Note:** As of Zuora Billing Release 306, any new customers who onboard on [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) or [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization) will no longer get this operation.\n\n\nRetrieves the metrics of an evergreen subscription in a specified order.\n',
    })
    .input(
      v.object({
        orderNumber: v.string(),
        subscriptionNumber: v.string(),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
  getV1OrdersOrderNumberRampMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/orders/{orderNumber}/ramp-metrics',
      tags: ['Ramps'],
      summary: 'List ramp metrics by order number',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key ramp metrics about a specified order, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
    })
    .input(v.object({ orderNumber: v.string() })),
  putV1OrdersOrderNumberTriggerDates: oc
    .route({
      method: 'PUT',
      path: '/v1/orders/{orderNumber}/triggerDates',
      tags: ['Orders'],
      summary: 'Update order action trigger dates',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates the triggering dates for either of the following order actions:\n * CreateSubscription\n * AddProduct\n * UpdateProduct\n * RemoveProduct\n * RenewSubscription\n * TermsAndConditions\n',
    })
    .input(v.object({ orderNumber: v.string() })),
  postV1PaymentMethods: oc.route({
    method: 'POST',
    path: '/v1/payment-methods',
    tags: ['Payment Methods'],
    summary: 'Create a payment method',
    description:
      'You can use this operation to create either a payment method associated with a specific customer account, or an orphan payment method that is not associated with any customer account. The orphan payment method must be associated with a customer account within 10 days. Otherwise, it will be deleted.\n\nThis operation supports the payment methods listed below.\n\n### PayPal Express Checkout\nThe following request body fields are specific to this payment method:\n* `BAID` (required)\n* `email` (required)\n\n### PayPal Native Express Checkout\nThe following request body fields are specific to this payment method:\n* `BAID` (required)\n* `email` (optional)\n\n### PayPal Adaptive\nThe following request body fields are specific to this payment method:\n* `preapprovalKey` (required)\n* `email` (required)\n\n### Credit Card\nThe following request body fields are specific to this payment method:\n* `cardHolderInfo` (`cardHolderName` required)\n* `cardNumber` (required)\n* `cardType` (required)\n* `expirationMonth` (required)\n* `expirationYear` (required)\n* `mitConsentAgreementRef`\n* `mitConsentAgreementSrc`\n* `mitNetworkTransactionId`\n* `mitProfileAction`\n* `mitProfileType`\n* `mitProfileAgreedOn`\n* `securityCode`\n* `checkDuplicated`\n\n\n\n### ACH\nThe following request body fields are applicable to this payment method:\n* `bankABACode` (required)\n* `bankAccountName` (required)\n* `bankAccountNumber` (required)\n* `bankAccountType` (required)\n* `bankName` (required)\n* `addressLine1`\n* `addressLine2`\n* `phone`\n* `email`\n* `city`\n* `country`\n* `state`\n* `zipCode`\n\n### SEPA\nThe following request body fields are applicable to this payment method:\n* `IBAN` (required)\n* `accountHolderInfo` (required)\n* `businessIdentificationCode`\n\n\n### Betalingsservice (Direct Debit DK)\nThe following request body fields are applicable to this payment method:\n* `accountNumber` (required)\n* `identityNumber` (required)\n* `bankCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Autogiro (Direct Debit SE)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `identityNumber` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required) \n\n\n### Bacs (Direct Debit UK)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Becs (Direct Entry AU)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Becsnz (Direct Debit NZ)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### PAD (Pre-Authorized Debit)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Custom payment methods\nNote: This feature is in the Early Adopter phase. If you want to use this feature, submit a request at [Zuora Global Support](http://support.zuora.com/) to enable the Universal Payment Connector and Open Payment Method services that support this feature.\n\nWith the support of Universal Payment Connector (UPC) and Open Payment Method (OPM) services, you can create custom payment methods by using the fields defined in a definition file for this type of custom payment method. See [Set up custom payment gateways and payment methods](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/MB_Set_up_custom_payment_gateways_and_payment_methods) for details.\n',
  }),
  postV1PaymentMethodsCreditCards: oc.route({
    method: 'POST',
    path: '/v1/payment-methods/credit-cards',
    tags: ['Payment Methods'],
    summary: 'Create a credit card payment method',
    description:
      'You can create a credit card payment method for a customer account or an orphan credit card payment method that is not associated with any customer account. The orphan payment method must be associated with a customer account within 10 days. Otherwise, it will be deleted.\n\nThis API call is CORS Enabled. Use client-side JavaScript to invoke the call. \n\n**Note**: If you use this operation to create credit card payment methods instead of using the [iFrame of Hosted Payment Pages](https://knowledgecenter.zuora.com/CB_Billing/LA_Hosted_Payment_Pages/C_Hosted_Payment_Pages/B_Implementing_Hosted_Payment_Pages_on_Your_Website/C_Embed_and_Submit_the_iFrame), you are subject to PCI-compliance audit requirements.\n',
  }),
  getV1PaymentMethodsCreditCardsAccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/payment-methods/credit-cards/accounts/{account-key}',
      tags: ['Payment Methods'],
      summary: 'List all credit card payment methods of an account',
      description:
        'This REST API reference describes how to retrieve all credit card\ninformation for the specified customer account. \n\n## Notes\nThe response includes details of credit or debit cards for the specified customer account. Card numbers are masked, e.g., "************1234". Cards are returned in reverse chronological order of last update.\n\nThough you can also send requests for bank transfer, ACH, or other supported payment methods, the response will not include effective details of these payment methods.\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  putV1PaymentMethodsCreditCardsPaymentMethodId: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-methods/credit-cards/{payment-method-id}',
      tags: ['Payment Methods'],
      summary: 'Update a credit card payment method',
      description: 'Updates an existing credit card payment method.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  postV1PaymentMethodsDecryption: oc.route({
    method: 'POST',
    path: '/v1/payment-methods/decryption',
    tags: ['Payment Methods'],
    summary: 'Create an Apple Pay payment method',
    description:
      'The decryption API endpoint can conditionally perform 3 tasks in one atomic call:\n  * Decrypt Apple Pay Payment token\n  * Create Credit Card Payment Method in Zuora with decrypted Apple Pay information\n  * Process Payment on a specified Invoice (optional)\n',
  }),
  getV1PaymentMethodsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/v1/payment-methods/{payment-method-id}',
      tags: ['Payment Methods'],
      summary: 'Retrieve a payment method',
      description:
        'This operation allows you to get the detailed information about a payment method.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  putV1PaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-methods/{payment-method-id}',
      tags: ['Payment Methods'],
      summary: 'Update a payment method',
      description:
        'This operation allows you to update an existing payment method. \n\nThe following request body fields can be updated regardless of payment method types:\n* `authGateway`\n* `gatewayOptions`\n* `accountHolderInfo`\n* Custom fields\n\nThe following request body fields can be updated only for the Credit Card payment method:\n* `expirationMonth` \n* `expirationYear`\n* `securityCode`\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  deleteV1PaymentMethodsPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/v1/payment-methods/{payment-method-id}',
      tags: ['Payment Methods'],
      summary: 'Delete a payment method',
      description:
        "Deletes a credit card payment method.\n\nIf the specified payment method is the account's default payment\nmethod, the request will fail.  In that case, you must first designate a\ndifferent payment method for that customer to be the default.\n\nFor a use case of this operation, see [Configure Payment Methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).\n",
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  postV1PaymentMethodsPaymentMethodIdAuthorize: oc
    .route({
      method: 'POST',
      path: '/v1/payment-methods/{payment-method-id}/authorize',
      tags: ['Payment Methods'],
      summary: 'Create authorization',
      description:
        '**Note:** If you want to enable this feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nEnables you to authorize the availability of funds for a transaction but delay the capture of funds until a later time. Subsequently, use [CRUD: Create a payment](https://www.zuora.com/developer/api-reference/#operation/Object_POSTPayment) or [Create a payment](https://www.zuora.com/developer/api-reference/#operation/POST_CreatePayment) to capture the authorized funds, or use [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization) to cancel the authorization. \n\nThe payment gateways that support this operation include:\n\n* Adyen integration v2.0 - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n* CyberSource 1.28\n* CyberSource 1.97\n* CyberSource 2.0 - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n* Chase Paymentech Orbital\n* Ingenico ePayments\n* Verifi - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n\nNote that CyberSource 2.0 supports the Delayed Capture feature for both Credit Cards and Credit Card Reference payment methods.\n\nIf you have the Invoice Settlement feature enabled, use the [Create payment](https://www.zuora.com/developer/api-reference/#operation/POST_CreatePayment) operation to capture the funds instead of the [CRUD: Create payment](https://www.zuora.com/developer/api-reference/#operation/Object_POSTPayment) operation.\n      \n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  getV1PaymentMethodsPaymentMethodIdProfiles: oc
    .route({
      method: 'GET',
      path: '/v1/payment-methods/{payment-method-id}/profiles',
      tags: ['Payment Methods'],
      summary: 'List stored credential profiles of a payment method',
      description:
        'Retrieves the stored credential profiles within a payment method.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
    })
    .input(
      v.object({
        'payment-method-id': v.string(),
        includeAll: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  postV1PaymentMethodsPaymentMethodIdProfiles: oc
    .route({
      method: 'POST',
      path: '/v1/payment-methods/{payment-method-id}/profiles',
      tags: ['Payment Methods'],
      summary: 'Create a stored credential profile',
      description:
        'Creates a stored credential profile within a payment method.\n\nThe stored credential profile represents a consent agreement that you have established with a customer. When you use the payment method in a transaction, Zuora may include information from the stored credential profile to inform the payment processor that the transaction is related to your pre-existing consent agreement with the customer.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel: oc
    .route({
      method: 'POST',
      path: '/v1/payment-methods/{payment-method-id}/profiles/{profile-number}/cancel',
      tags: ['Payment Methods'],
      summary: 'Cancel a stored credential profile',
      description:
        'Cancels a stored credential profile within a payment method.\n\nCancelling the stored credential profile indicates that the stored credentials are no longer valid, per a customer request. You cannot reactivate the stored credential profile after you have cancelled it.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
    })
    .input(
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire: oc
    .route({
      method: 'POST',
      path: '/v1/payment-methods/{payment-method-id}/profiles/{profile-number}/expire',
      tags: ['Payment Methods'],
      summary: 'Expire a stored credential profile',
      description:
        'Expires a stored credential profile within a payment method.\n\nExpiring the stored credential profile indicates that the stored credentials are no longer valid, per an expiration policy in the stored credential transaction framework. You cannot reactivate the stored credential profile after you have expired it.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
    })
    .input(
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  putV1PaymentMethodsPaymentMethodIdScrub: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-methods/{payment-method-id}/scrub',
      tags: ['Payment Methods'],
      summary: 'Scrub a payment method',
      description:
        '\nThis operation enables you to replace all sensitive data in a payment method, related payment method snapshot table, and four related log tables with dummy values that will be stored in Zuora databases. \n\nThis operation will scrub the sensitive data and soft-delete the specified payment method at the same time. \n\nIf you want to delete or anonymize personal data in Zuora, you must scrub the payment method before anonymizing the associated account and contact. See [Delete or anonymize personal data](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Responding_to_individual_requests_for_access%2C_correction%2C_and_deletion_of_data_under_applicable_privacy_laws#Edit_and_correct_personal_data) for more information.\n\n**Note:** In order to use this operation, you must ensure that the **Scrub Sensitive Data of Specific Payment Method payments** permission is enabled in your user role. Contact your tenant administrator if you want to enable this permission. See [Scrub Payment Methods](https://knowledgecenter.zuora.com/CB_Billing/L_Payment_Methods/Scrub_Payment_Methods) for more information.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  putV1PaymentMethodsPaymentMethodIdVerify: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-methods/{payment-method-id}/verify',
      tags: ['Payment Methods'],
      summary: 'Verify a payment method',
      description:
        'Sends an authorization request to the corresponding payment gateway to verify the payment method, even though no changes are made for the payment method. Supported payment methods are Credit Cards and Paypal.\n\nZuora now supports performing a standalone zero dollar verification or one dollar authorization for credit cards. It also supports a billing agreement status check on PayPal payment methods.\n\nIf a payment method is created by Hosted Payment Pages and is not assigned to any billing account, the payment method cannot be verified through this operation.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  postV1PaymentMethodsPaymentMethodIdVoidAuthorize: oc
    .route({
      method: 'POST',
      path: '/v1/payment-methods/{payment-method-id}/voidAuthorize',
      tags: ['Payment Methods'],
      summary: 'Cancel authorization',
      description:
        '**Note:** If you wish to enable this feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nAllows you to cancel an authorization. The payment gateways that support this operation include Verifi, CyberSource 1.28, CyberSource 1.97, Chase Paymentech Orbital, and Ingenico ePayments.\n',
    })
    .input(v.object({ 'payment-method-id': v.string() })),
  getV1PaymentRuns: oc
    .route({
      method: 'GET',
      path: '/v1/payment-runs',
      tags: ['Payment Runs'],
      summary: 'List payment runs',
      description:
        'Retrieves the information about all payment runs. You can define filterable fields to restrict the data returned in the response.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/payment-runs?status=Processed\n\n- /v1/payment-runs?targetDate=2017-10-10&status=Pending\n\n- /v1/payment-runs?status=Completed&sort=+updatedDate\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Pending', 'Processing', 'Completed', 'Error', 'Canceled'])),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(GETPaymentRunCollectionTypeSchema),
  postV1PaymentRuns: oc.route({
    method: 'POST',
    path: '/v1/payment-runs',
    tags: ['Payment Runs'],
    summary: 'Create a payment run',
    description:
      'Creates a payment run. You can create a payment run to be executed immediately after it is created, or a scheduled payment run to be executed in future.\n\nTo filter the payments to be collected for a payment run, you can use either of the following methods but not both:\n\n  - Use the `accountId`, `batch`, `billCycleDay`, `currency`, `paymentGatewayId`, and `billingRunId` fields to define the billing documents to be collected.\n  - Use the `data` field to specify the records of accounts and billing documents to be collected, in a more flexible manner.\n\nIf no filter criteria are specified in the request body, the payment run collects payments for all accounts.\n',
  }),
  getV1PaymentRunsPaymentRunId: oc
    .route({
      method: 'GET',
      path: '/v1/payment-runs/{paymentRunId}',
      tags: ['Payment Runs'],
      summary: 'Retrieve a payment run',
      description: 'Retrives the information about a specific payment run.\n',
    })
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunTypeSchema),
  putV1PaymentRunsPaymentRunId: oc
    .route({
      method: 'PUT',
      path: '/v1/payment-runs/{paymentRunId}',
      tags: ['Payment Runs'],
      summary: 'Update a payment run',
      description:
        'Updates the information about an unexecuted payment run. Only pending payment runs can be updated.\n\nIf none of the **accountId**, **batch**, **billCycleDay**, **currency**, **paymentGatewayId**, and **billingRunId** fields is specified in the request body, the corresponding payment run collects payments for all accounts.\n',
    })
    .input(v.object({ paymentRunId: v.string() })),
  deleteV1PaymentRunsPaymentRunId: oc
    .route({
      method: 'DELETE',
      path: '/v1/payment-runs/{paymentRunId}',
      tags: ['Payment Runs'],
      summary: 'Delete a payment run',
      description:
        'Deletes a payment run. Only payment runs with the Canceled or Error status can be deleted.\n',
    })
    .input(v.object({ paymentRunId: v.string() }))
    .output(CommonResponseTypeSchema),
  getV1PaymentRunsPaymentRunIdData: oc
    .route({
      method: 'GET',
      path: '/v1/payment-runs/{paymentRunId}/data',
      tags: ['Payment Runs'],
      summary: 'Retrieve payment run data',
      description:
        'Retrieves payment run data and the processing result with details, if the `data` field was specified in the Create payment run operation.\n   \n',
    })
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunDataArrayResponseSchema),
  getV1PaymentRunsPaymentRunIdSummary: oc
    .route({
      method: 'GET',
      path: '/v1/payment-runs/{paymentRunId}/summary',
      tags: ['Payment Runs'],
      summary: 'Retrieve a payment run summary',
      description: 'Retrives the summary of a payment run.\n',
    })
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunSummaryResponseSchema),
  getV1Paymentgateways: oc.route({
    method: 'GET',
    path: '/v1/paymentgateways',
    tags: ['Payment Gateways'],
    summary: 'List all payment gateways',
    description: 'Retrieves the basic information about all the payment gateways.\n',
  }),
  getV1Payments: oc
    .route({
      method: 'GET',
      path: '/v1/payments',
      tags: ['Payments'],
      summary: 'List payments',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all payments from all your customer accounts.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`.\n\nExamples:\n\n- /v1/payments?status=Processed\n\n- /v1/payments?currency=USD&status=Processed\n\n- /v1/payments?status=Processed&type=External&sort=+number\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        appliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditBalanceAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        currency: v.optional(v.string()),
        effectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        refundAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(
          v.picklist(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted']),
        ),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        unappliedAmount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  postV1Payments: oc.route({
    method: 'POST',
    path: '/v1/payments',
    tags: ['Payments'],
    summary: 'Create a payment',
    description:
      '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates a payment in the following scenarios:\n\n- A full or partial payment on an invoice or a debit memo\n- A full or partial payment on several invoices and debit memos\n- An unapplied payment in the following situations:\n  - You do not know which customer account the payment belongs to.\n  - You know which customer account the payment belongs to, but you do not know which invoice the payment is applied to.\n  - You receive a payment from your customer that exceeds the balance on the invoice.\n  - You receive a payment from your customer before the invoice has been created.\n  - You intend to create a payment without any invoices or debit memos.\n- A standalone payment. If you only need to create and process an electronic payment in Zuora through a Zuora gateway integration but settle the payment outside of Zuora, you can create a standalone payment. For a standalone payment, you can specify a currency different from the payment currency in the customer account settings. \n\n  The support for standalone payments is in the Early Adopter phase. If you want to use this feature, submit a request at [Zuora Global Support](http://support.zuora.com/) to enable it.\n\nIf you do not know to which customer account the payment belongs, you can create a payment without specifying a customer account.\n\nWhen you create a payment, the total number of invoice items and debit memo items that the payment will apply to should be less than or equal to 10,000.\n\nFor more information, see [Create Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/AA_Create_Payments) and [Create Payments Without Specifying Customer Accounts](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/AA_Create_Payments_Without_Specifying_Customer_Accounts).\n    \n',
  }),
  getV1PaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{paymentId}',
      tags: ['Payments'],
      summary: 'Retrieve a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about one specific payment.\n',
    })
    .input(v.object({ paymentId: v.string() })),
  putV1PaymentsPaymentId: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{paymentId}',
      tags: ['Payments'],
      summary: 'Update a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates a payment.\n',
    })
    .input(v.object({ paymentId: v.string() })),
  deleteV1PaymentsPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/payments/{paymentId}',
      tags: ['Payments'],
      summary: 'Delete a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a payment. Only payments with the Cancelled status can be deleted. \n\nIf you have the Invoice Settlement feature enabled, overpayments applied to credit balance cannot be deleted.\n',
    })
    .input(v.object({ paymentId: v.string() })),
  putV1PaymentsPaymentIdApply: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{paymentId}/apply',
      tags: ['Payments'],
      summary: 'Apply a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nApplies an unapplied payment to invoices and debit memos.\n\nWhen you apply a payment, the total number of invoice items and debit memo items that the payment will apply to must be less than or equal to 10,000.\n        \nIf the limit is hit, you can follow the instructions:\n- If you want to apply one payment to multiple invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to apply one payment to a single invoice or debit memo with a large volume of items, you have to specify invoice items in the request. The maximum number of invoice items that you can specify in the request is 1,000.\n\nFor more information, see [Apply Unapplied Payments to Invoices and Debit Memos](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Apply_Unapplied_Payments_to_Invoices_and_Debit_Memos).\n',
    })
    .input(v.object({ paymentId: v.string() })),
  putV1PaymentsPaymentIdCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{paymentId}/cancel',
      tags: ['Payments'],
      summary: 'Cancel a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a payment. \n\nIf you have the Invoice Settlement feature enabled, overpayments applied to credit balance cannot be cancelled.\n',
    })
    .input(v.object({ paymentId: v.string() })),
  getV1PaymentsPaymentIdParts: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{paymentId}/parts',
      tags: ['Payments'],
      summary: 'List all parts of a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a payment. A payment can consist of an unapplied part, and several parts applied to invoices and debit memos. You can use this operation to get all the applied and unapplied portions of a payment.\n',
    })
    .input(
      v.object({
        paymentId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1PaymentsPaymentIdPartsPartid: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{paymentId}/parts/{partid}',
      tags: ['Payments'],
      summary: 'Retrieve a payment part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific payment part. A payment can consist of an unapplied part, and several parts applied to invoices and debit memos.\n',
    })
    .input(v.object({ partid: v.string(), paymentId: v.string() })),
  getV1PaymentsPaymentIdPartsPartidItemparts: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{paymentId}/parts/{partid}/itemparts',
      tags: ['Payments'],
      summary: 'List all payment part items',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a payment part. A payment part item is a single line item in a payment part. A payment part can consist of several different types of items.\n',
    })
    .input(
      v.object({
        partid: v.string(),
        paymentId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1PaymentsPaymentIdPartsPartidItempartsItempartid: oc
    .route({
      method: 'GET',
      path: '/v1/payments/{paymentId}/parts/{partid}/itemparts/{itempartid}',
      tags: ['Payments'],
      summary: 'Retrieve a payment part item',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific payment part item. A payment part item is a single line item in a payment part. A payment part can consist of several different types of items.\n',
    })
    .input(v.object({ partid: v.string(), itempartid: v.string(), paymentId: v.string() })),
  postV1PaymentsPaymentIdRefunds: oc
    .route({
      method: 'POST',
      path: '/v1/payments/{paymentId}/refunds',
      tags: ['Payments'],
      summary: 'Refund a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRefunds a full or partial unapplied payment to your customers. To refund applied payments, you must unapply the applied payments from the invoices or debit memos, and then refund the unapplied payments to customers.\n\nFor more information, see [Refund Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Z_Refund_Payments).\n\nFor a use case of this operation, see [Refund processing](https://www.zuora.com/developer/api-guides/#Refund-processing).\n',
    })
    .input(v.object({ paymentId: v.string() })),
  putV1PaymentsPaymentIdTransfer: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{paymentId}/transfer',
      tags: ['Payments'],
      summary: 'Transfer a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nTransfers an unapplied payment.\n\nFor more information, see [Transfer Unapplied Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Transfer_Unapplied_Payments).\n',
    })
    .input(v.object({ paymentId: v.string() })),
  putV1PaymentsPaymentIdUnapply: oc
    .route({
      method: 'PUT',
      path: '/v1/payments/{paymentId}/unapply',
      tags: ['Payments'],
      summary: 'Unapply a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnapplies an applied payment from invoices and debit memos.\n\nWhen you unapply a payment, the total number of invoice items and debit memo items that the payment will unapply from must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the instructions:\n- If you want to unapply one payment without specifying invoices or debit memos, you have to specify the invoices or debit memos in the request.\n- If you want to unapply one payment from multiple specified invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to unapply one payment from a single invoice or debit memo with a large volume of items, you have to specify invoice items in the request. The maximum number of invoice items that you can specify in the request is 1,000.\n\nFor more information, see [Unapply Payments from Invoices and Debit Memos](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Unapply_Payments_from_Invoices_and_Debit_Memos).\n',
    })
    .input(v.object({ paymentId: v.string() })),
  postV1QuotesDocument: oc.route({
    method: 'POST',
    path: '/v1/quotes/document',
    tags: ['Quotes Document'],
    summary: 'Generate a quote document',
    description:
      'The `document` call generates a quote document and returns the generated document URL. You can directly access the generated quote file through the returned URL.\n\nThe `document` call should be only used from Zuora Quotes. \n\n## File Size Limitation \nThe maximum export file size is 2047MB. If you have large data requests that go over this limit, you will get the following 403 HTTP response code from Zuora:\n`security:max-object-size>2047MB</security:max-object-size>`\n\nSubmit a request at [Zuora Global Support](http://support.zuora.com/) if you require additional assistance.\n\nWe can work with you to determine if large file optimization is an option for you.\n',
  }),
  getV1RampsRampNumber: oc
    .route({
      method: 'GET',
      path: '/v1/ramps/{rampNumber}',
      tags: ['Ramps'],
      summary: 'Retrieve a ramp',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves the latest definition of a specified ramp.\n',
    })
    .input(v.object({ rampNumber: v.string() })),
  getV1RampsRampNumberRampMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/ramps/{rampNumber}/ramp-metrics',
      tags: ['Ramps'],
      summary: 'List all ramp metrics of a ramp',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key metrics about a specified ramp, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
    })
    .input(v.object({ rampNumber: v.string() })),
  getV1RateplanProductIdProductRatePlan: oc
    .route({
      method: 'GET',
      path: '/v1/rateplan/{product_id}/productRatePlan',
      tags: ['Product Rate Plans'],
      summary: 'List all product rate plans of a product',
      description:
        'Retrieves information about all product rate plans of a specific product.\n\nFor a use case of this operation, see [Retrieve the product catalog](https://www.zuora.com/developer/api-guides/#Retrieve-the-product-catalog).\n',
    })
    .input(
      v.object({
        product_id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1Refunds: oc
    .route({
      method: 'GET',
      path: '/v1/refunds',
      tags: ['Refunds'],
      summary: 'List refunds',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all refunds. Two types of refunds are available, electronic refunds and external refunds.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`.\n\nExamples:\n\n- /v1/refunds?status=Processed\n\n- /v1/refunds?amount=4&status=Processed\n\n- /v1/refunds?status=Processed&type=External&sort=+number\n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        accountId: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        methodType: v.optional(
          v.picklist([
            'ACH',
            'Cash',
            'Check',
            'CreditCard',
            'PayPal',
            'WireTransfer',
            'DebitCard',
            'CreditCardReferenceTransaction',
            'BankTransfer',
            'Other',
          ]),
        ),
        number: v.optional(v.string()),
        paymentId: v.optional(v.string()),
        refundDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Processed', 'Canceled', 'Error', 'Processing'])),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
  postV1RefundsRefundIdReconcile: oc
    .route({
      method: 'POST',
      path: '/v1/refunds/{refund-id}/reconcile',
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reconcile a refund',
      description:
        'Reconciles a refund when receiving the gateway reconciliation request or event.\n',
    })
    .input(v.object({ 'refund-id': v.string() })),
  getV1RefundsRefundId: oc
    .route({
      method: 'GET',
      path: '/v1/refunds/{refundId}',
      tags: ['Refunds'],
      summary: 'Retrieve a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific refund.\n',
    })
    .input(v.object({ refundId: v.string() })),
  putV1RefundsRefundId: oc
    .route({
      method: 'PUT',
      path: '/v1/refunds/{refundId}',
      tags: ['Refunds'],
      summary: 'Update a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a refund.\n',
    })
    .input(v.object({ refundId: v.string() })),
  deleteV1RefundsRefundId: oc
    .route({
      method: 'DELETE',
      path: '/v1/refunds/{refundId}',
      tags: ['Refunds'],
      summary: 'Delete a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a refund. You can delete a refund with the Canceled or Error status. \n\nIf you have the Invoice Settlement feature enabled, refunds applied to credit balance cannot be deleted.\n',
    })
    .input(v.object({ refundId: v.string() })),
  putV1RefundsRefundIdCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/refunds/{refundId}/cancel',
      tags: ['Refunds'],
      summary: 'Cancel a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a refund.\n\nIf you have the Invoice Settlement feature enabled, refunds applied to credit balance cannot be cancelled.\n',
    })
    .input(v.object({ refundId: v.string() })),
  getV1RefundsRefundIdParts: oc
    .route({
      method: 'GET',
      path: '/v1/refunds/{refundId}/parts',
      tags: ['Refunds'],
      summary: 'List all parts of a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a refund.\n',
    })
    .input(v.object({ refundId: v.string() })),
  getV1RefundsRefundIdPartsRefundpartid: oc
    .route({
      method: 'GET',
      path: '/v1/refunds/{refundId}/parts/{refundpartid}',
      tags: ['Refunds'],
      summary: 'Retrieve a refund part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific refund part.\n',
    })
    .input(v.object({ refundpartid: v.string(), refundId: v.string() })),
  getV1RefundsRefundIdPartsRefundpartidItemparts: oc
    .route({
      method: 'GET',
      path: '/v1/refunds/{refundId}/parts/{refundpartid}/itemparts',
      tags: ['Refunds'],
      summary: 'List all refund part items',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about all items of a refund part. A refund part item is a single line item in a refund part. A refund part can consist of several different types of items.\n',
    })
    .input(
      v.object({
        refundpartid: v.string(),
        refundId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1RefundsRefundIdPartsRefundpartidItempartsItempartid: oc
    .route({
      method: 'GET',
      path: '/v1/refunds/{refundId}/parts/{refundpartid}/itemparts/{itempartid}',
      tags: ['Refunds'],
      summary: 'Retrieve a refund part item',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.  \n\nRetrieves the information about a specific refund part item. A refund part item is a single line item in a refund part. A refund part can consist of several different types of items.\n',
    })
    .input(v.object({ itempartid: v.string(), refundpartid: v.string(), refundId: v.string() })),
  getV1RevenueEventsRevenueSchedulesRsNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-events/revenue-schedules/{rs-number}',
      tags: ['Revenue Events'],
      summary: 'List all revenue events of a revenue schedule',
      description:
        '\nThis REST API reference describes how to get all revenue events in a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(
      v.object({
        'rs-number': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  getV1RevenueEventsEventNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-events/{event-number}',
      tags: ['Revenue Events'],
      summary: 'Retrieve a revenue event',
      description:
        'This REST API reference describes how to get revenue event details by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'event-number': v.string() })),
  getV1RevenueItemsChargeRevenueSummariesCrsNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-items/charge-revenue-summaries/{crs-number}',
      tags: ['Revenue Items'],
      summary: 'List revenue items by charge revenue summary number',
      description:
        'This REST API reference describes how to get the details for each revenue item in a charge revenue summary by specifying the charge revenue summary number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(
      v.object({
        'crs-number': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
      }),
    ),
  getV1RevenueItemsRevenueEventsEventNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-items/revenue-events/{event-number}',
      tags: ['Revenue Items'],
      summary: 'List revenue items by revenue event number',
      description:
        'This REST API reference describes how to get the details of each revenue item in a revenue event by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(
      v.object({
        'event-number': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
      }),
    ),
  putV1RevenueItemsRevenueEventsEventNumber: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-items/revenue-events/{event-number}',
      tags: ['Revenue Items'],
      summary: 'Update custom fields on revenue items by revenue event number',
      description:
        'This REST API reference describes how to update custom fields on revenue items by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'event-number': v.string() })),
  getV1RevenueItemsRevenueSchedulesRsNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-items/revenue-schedules/{rs-number}',
      tags: ['Revenue Items'],
      summary: 'List all revenue items of a revenue schedule',
      description:
        'This REST API reference describes how to get the details for each revenue items in a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(
      v.object({
        'rs-number': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
      }),
    ),
  putV1RevenueItemsRevenueSchedulesRsNumber: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-items/revenue-schedules/{rs-number}',
      tags: ['Revenue Items'],
      summary: 'Update custom fields on revenue items by revenue schedule number',
      description:
        'This REST API reference describes how to update custom fields on revenue Items by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  getV1RevenueRecognitionRulesProductChargesChargeKey: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-recognition-rules/product-charges/{charge-key}',
      tags: ['Revenue Rules'],
      summary: 'Retrieve a revenue recognition rule by product rate plan charge ID',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the revenue recognition rule associated with a production rate plan charge by specifying the charge ID.\n',
    })
    .input(v.object({ 'charge-key': v.string() })),
  getV1RevenueRecognitionRulesSubscriptionChargesChargeKey: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-recognition-rules/subscription-charges/{charge-key}',
      tags: ['Revenue Rules'],
      summary: 'Retrieve a revenue recognition rule by subscription charge ID',
      description:
        'Retrieves the revenue recognition rule associated with a subscription charge by specifying the charge ID. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'charge-key': v.string() })),
  getV1RevenueSchedulesCreditMemoItemsCmiId: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/credit-memo-items/{cmi-id}',
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by credit memo item ID\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about a revenue schedule by specifying a valid credit memo item ID.\n',
    })
    .input(v.object({ 'cmi-id': v.string() })),
  postV1RevenueSchedulesCreditMemoItemsCmiId: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/credit-memo-items/{cmi-id}',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a credit memo item (manual distribution)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a credit memo item, and manually distribute the revenue.\n',
    })
    .input(v.object({ 'cmi-id': v.string() })),
  postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/credit-memo-items/{cmi-id}/distribute-revenue-with-date-range',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a credit memo item (distribute by date range)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a credit memo item, and automatically distribute the revenue by specifying the recognition start and end dates.\n',
    })
    .input(v.object({ 'cmi-id': v.string() })),
  getV1RevenueSchedulesDebitMemoItemsDmiId: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/debit-memo-items/{dmi-id}',
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by debit memo item ID\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about a revenue schedule by specifying a valid debit memo item ID.\n',
    })
    .input(v.object({ 'dmi-id': v.string() })),
  postV1RevenueSchedulesDebitMemoItemsDmiId: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/debit-memo-items/{dmi-id}',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a debit memo item (distribute by date range)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a debit memo item, and manually distribute the revenue.\n',
    })
    .input(v.object({ 'dmi-id': v.string() })),
  postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/debit-memo-items/{dmi-id}/distribute-revenue-with-date-range',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a debit memo item (distribute by date range)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a debit memo item, and automatically distribute the revenue by specifying the recognition start and end dates.\n',
    })
    .input(v.object({ 'dmi-id': v.string() })),
  getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}',
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by invoice item adjustment key',
      description:
        'Retrieves the details of a revenue schedule by specifying a valid invoice item adjustment identifier. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'invoice-item-adj-key': v.string() })),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for an invoice item adjustment (manual distribution)',
      description:
        'Creates a revenue schedule for an Invoice Item Adjustment and manually distribute the revenue.\n',
    })
    .input(v.object({ 'invoice-item-adj-key': v.string() })),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}/distribute-revenue-with-date-range',
      tags: ['Revenue Schedules'],
      summary:
        'Create a revenue schedule for an invoice item adjustment (distribute by date range)',
      description:
        'Creates a revenue schedule for an Invoice Item Adjustment and distribute the revenue by specifying the recognition start and end dates.\n',
    })
    .input(v.object({ 'invoice-item-adj-key': v.string() })),
  getV1RevenueSchedulesInvoiceItemsInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/invoice-items/{invoice-item-id}',
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by invoice item ID',
      description:
        'Retrieves the details of a revenue schedule by specifying the invoice item ID.\n',
    })
    .input(v.object({ 'invoice-item-id': v.string() })),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemId: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/invoice-items/{invoice-item-id}',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for an invoice item (manual distribution)',
      description:
        'Creates a revenue schedule for an Invoice Item and manually distribute the revenue.\n',
    })
    .input(v.object({ 'invoice-item-id': v.string() })),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/invoice-items/{invoice-item-id}/distribute-revenue-with-date-range',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for an invoice item (distribute by date range)',
      description:
        'Creates a revenue schedule for an Invoice Item and distribute the revenue by specifying the recognition start and end dates.\n',
    })
    .input(v.object({ 'invoice-item-id': v.string() })),
  getV1RevenueSchedulesProductChargesChargeKeyAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/product-charges/{charge-key}/{account-key}',
      tags: ['Revenue Schedules'],
      summary: 'List revenue schedules of a product charge by charge ID and account key\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about all revenue schedules of a product rate plan charge by specifying the charge ID and billing account ID.\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        'charge-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  getV1RevenueSchedulesSubscriptionChargesChargeKey: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/subscription-charges/{charge-key}',
      tags: ['Revenue Schedules'],
      summary: 'List revenue schedules by subscription charge key',
      description:
        'Retrieves the revenue schedule details by specifying subscription charge ID. Request and response field descriptions and sample code are provided\n',
    })
    .input(
      v.object({
        'charge-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  postV1RevenueSchedulesSubscriptionChargesChargeKey: oc
    .route({
      method: 'POST',
      path: '/v1/revenue-schedules/subscription-charges/{charge-key}',
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule by subscription charge key',
      description:
        'Creates a revenue schedule by specifying the subscription charge. This method is for custom unlimited revenue recognition only.\n\n**Note**: You can create a maximum of 3,000 revenue schedules for a subscription charge.\n',
    })
    .input(v.object({ 'charge-key': v.string() })),
  getV1RevenueSchedulesRsNumber: oc
    .route({
      method: 'GET',
      path: '/v1/revenue-schedules/{rs-number}',
      tags: ['Revenue Schedules'],
      summary: 'List all details of a revenue schedule',
      description:
        'Retrieves the details of a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  deleteV1RevenueSchedulesRsNumber: oc
    .route({
      method: 'DELETE',
      path: '/v1/revenue-schedules/{rs-number}',
      tags: ['Revenue Schedules'],
      summary: 'Delete a revenue schedule',
      description:
        'Deletes a revenue schedule by specifying its revenue schedule number\n## Prerequisites\nYou must have the Delete Custom Revenue Schedule permissions in Zuora Finance.\n\nThe revenue schedule must not be associated with any invoice item, invoice item adjustment, or credit/debit memo item in Zuora Billing.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  putV1RevenueSchedulesRsNumberBasicInformation: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-schedules/{rs-number}/basic-information',
      tags: ['Revenue Schedules'],
      summary: 'Update a revenue schedule',
      description:
        'Retrieves basic information of a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-schedules/{rs-number}/distribute-revenue-across-accounting-periods',
      tags: ['Revenue Schedules'],
      summary: 'Distribute revenue across accounting periods',
      description:
        'Distributes revenue by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-schedules/{rs-number}/distribute-revenue-on-specific-date',
      tags: ['Revenue Schedules'],
      summary: 'Distribute revenue on a specific date',
      description:
        'Distributes revenue on a specific recognition date. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange: oc
    .route({
      method: 'PUT',
      path: '/v1/revenue-schedules/{rs-number}/distribute-revenue-with-date-range',
      tags: ['Revenue Schedules'],
      summary: 'Distribute revenue in a recognition period',
      description:
        'Distributes revenue by specifying the recognition start and end dates. Request and response field descriptions and sample code are provided.\n',
    })
    .input(v.object({ 'rs-number': v.string() })),
  putV1RevproAccountingCodes: oc.route({
    method: 'PUT',
    path: '/v1/revpro-accounting-codes',
    tags: ['Zuora Revenue Integration'],
    summary: 'Update a Zuora Revenue accounting code',
    description:
      'Update the Zuora Revenue accounting code that corresponds to a specific Product Rate Plan Charge Id in Zuora Billing.',
  }),
  postV1RsaSignatures: oc.route({
    method: 'POST',
    path: '/v1/rsa-signatures',
    tags: ['RSA Signatures'],
    summary: 'Generate an RSA signature',
    description:
      'The REST API used in Payment Pages 2.0 are CORS (Cross-Origin Resource Sharing) enabled and therefore requires a digital signature. The POST rsa_signatures call generates and returns the required digital signature and token for a Payment Pages 2.0 form. You need to pass the generated signature to your client for it to access Payment Pages 2.0. \n    \nThis REST service should be used only when you implement Payment Pages 2.0. \n\n**Note:** To avoid potential credit card fraud attacks, you should secure your Payment Pages from being accessed by fraudulent users before you issue client-side digital signatures and tokens. See [Manage Token Issuance](https://knowledgecenter.zuora.com/CB_Billing/LA_Hosted_Payment_Pages/B_Payment_Pages_2.0/F_Generate_the_Digital_Signature_for_Payment_Pages_2.0#Manage_Token_Issuance) for more information.\n',
  }),
  postV1RsaSignaturesDecrypt: oc.route({
    method: 'POST',
    path: '/v1/rsa-signatures/decrypt',
    tags: ['RSA Signatures'],
    summary: 'Decrypt an RSA signature',
    description:
      'The REST API used in Payment Pages 2.0 are CORS (Cross-Origin Resource Sharing) enabled and therefore requires a digital signature. You use rsa_signatures to generate the required digital signature and token for a Payment Pages 2.0 form, and then you use the decrypt REST service to decrypt the signature to validate the signature and key.\n\nThis REST service should be used only when you implement Payment Pages 2.0. \n',
  }),
  getV1SequenceSets: oc
    .route({
      method: 'GET',
      path: '/v1/sequence-sets',
      tags: ['Sequence Sets'],
      summary: 'List sequence sets',
      description:
        'Retrieves information about all sequence sets configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\nYou can use query parameters to restrict the data returned in the response.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        name: v.optional(v.string()),
      }),
    ),
  postV1SequenceSets: oc.route({
    method: 'POST',
    path: '/v1/sequence-sets',
    tags: ['Sequence Sets'],
    summary: 'Create sequence sets',
    description:
      'Creates sequence sets, allowing distinct numbering sequences for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\nYou can create a maximum of 100 sequence sets in one single request. A sequence set comprises a set of custom prefixes and starting numbers that are used for billing documents to generate, and payments and refunds to create.\n\nSee [Prefix and Numbering Configuration for Billing Documents](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Prefix_and_Numbering_Configuration_for_Billing_Documents) for more information about limitations.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
  }),
  getV1SequenceSetsId: oc
    .route({
      method: 'GET',
      path: '/v1/sequence-sets/{id}',
      tags: ['Sequence Sets'],
      summary: 'Retrieve a sequence set',
      description:
        'Retrieves information about a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(v.object({ id: v.string() })),
  putV1SequenceSetsId: oc
    .route({
      method: 'PUT',
      path: '/v1/sequence-sets/{id}',
      tags: ['Sequence Sets'],
      summary: 'Update a sequence set',
      description:
        'Updates a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(v.object({ id: v.string() })),
  deleteV1SequenceSetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/sequence-sets/{id}',
      tags: ['Sequence Sets'],
      summary: 'Delete a sequence set',
      description:
        'Deletes a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
    })
    .input(v.object({ id: v.string() })),
  getV1SettingsFinanceRevenueAutomationStartDate: oc.route({
    method: 'GET',
    path: '/v1/settings/finance/revenue-automation-start-date',
    tags: ['Revenue Rules'],
    summary: 'Retrieve a revenue automation start date',
    description:
      'Describes how to get the revenue automation start date. Request and response field descriptions and sample code are provided.\n',
  }),
  postV1Subscriptions: oc.route({
    method: 'POST',
    path: '/v1/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Create a subscription',
    description:
      'This REST API reference describes how to create a new subscription for an existing customer account.\n\n## Notes\n\nIf you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n\nIf `invoiceCollect` is `true`, the call will not return `success` = `true` unless the subscription, invoice, and payment are all successful.\n\nDefault values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows. This API operation does not support creating a pending subscription.\n\n|        | serviceActivationDate(SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified| SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n',
  }),
  getV1SubscriptionsAccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/accounts/{account-key}',
      tags: ['Subscriptions'],
      summary: 'List subscriptions by account key',
      description:
        'Retrieves all subscriptions associated with the specified account. Zuora only returns the latest version of the subscriptions.\n\nSubscription data is returned in reverse chronological order based on `updatedDate`.\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'charge-detail': v.optional(v.string()),
      }),
    ),
  postV1SubscriptionsPreview: oc.route({
    method: 'POST',
    path: '/v1/subscriptions/preview',
    tags: ['Subscriptions'],
    summary: 'Preview a subscription',
    description:
      'The REST API reference describes how to create a new subscription in preview mode. This call does not require a valid customer account. It can be used to show potential new customers a preview of a subscription with complete details and charges before creating an account, or to let existing customers preview a subscription with all charges before committing.\n\n## Notes\n- The response of the Preview Subscription call is based on the REST API minor version you set in the request header. The response structure might be different if you use different minor version numbers. \n\n- If you have the Invoice Settlement feature enabled, we recommend that you set the `zuora-version` parameter to `207.0` or later. Otherwise, an error is returned.\n\n\n- Default values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows.\n\n|        | serviceActivationDate (SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified      | SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n',
  }),
  getV1SubscriptionsSubscriptionKey: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{subscription-key}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription by key',
      description:
        'This REST API reference describes how to retrieve detailed information about a specified subscription in the latest version.\n',
    })
    .input(v.object({ 'subscription-key': v.string(), 'charge-detail': v.optional(v.string()) })),
  putV1SubscriptionsSubscriptionKey: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscription-key}',
      tags: ['Subscriptions'],
      summary: 'Update a subscription',
      description:
        'Use this call to make the following kinds of changes to a subscription:\n  * Add a note\n  * Change the renewal term or auto-renewal flag\n  * Change the term length or change between evergreen and termed\n  * Add a new product rate plan\n  * Remove an existing subscription rate plan\n  * Change the quantity or price of an existing subscription rate plan\n\n## Notes\n* The Update Subscription call creates a new subscription, which has the old subscription number but a new subscription ID.  The old subscription is canceled but remains in the system.\n* In one request, this call can make:\n  * Up to 9 combined add, update, and remove changes\n  * No more than 1 change to terms & conditions\n* Updates are performed in the following sequence:\n  1. First change the notes on the existing subscription, if requested.\n  2. Then change the terms and conditions, if requested.\n  3. Then perform the remaining amendments based upon the effective dates specified. If multiple amendments have the same contract-effective dates, then execute adds before updates, and updates before removes.\n* The update operation is atomic. If any of the updates fails, the entire operation is rolled back.\n* The response of the Update Subscription call is based on the REST API minor version you set in the request header. The response structure might be different if you use different minor version numbers. \n* If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n\n## Override a Tiered Price\nThere are two ways you override a tiered price:\n\n* Override a specific tier number\nFor example: `tiers[{tier:1,price:8},{tier:2,price:6}]`\n\n* Override the entire tier structure\nFor example:  `tiers[{tier:1,price:8,startingUnit:1,endingUnit:100,priceFormat:"FlatFee"},\n{tier:2,price:6,startingUnit:101,priceFormat:"FlatFee"}]`\n\nIf you just override a specific tier, do not include the `startingUnit` field in the request.\n',
    })
    .input(v.object({ 'subscription-key': v.string() })),
  putV1SubscriptionsSubscriptionKeyCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscription-key}/cancel',
      tags: ['Subscriptions'],
      summary: 'Cancel a subscription',
      description:
        'This REST API reference describes how to cancel an active subscription.\n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
    })
    .input(v.object({ 'subscription-key': v.string() })),
  putV1SubscriptionsSubscriptionKeyRenew: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscription-key}/renew',
      tags: ['Subscriptions'],
      summary: 'Renew a subscription',
      description:
        'Renews a termed subscription using existing renewal terms.\n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
    })
    .input(v.object({ 'subscription-key': v.string() })),
  putV1SubscriptionsSubscriptionKeyResume: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscription-key}/resume',
      tags: ['Subscriptions'],
      summary: 'Resume a subscription',
      description:
        'This REST API reference describes how to resume a suspended subscription.  \n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
    })
    .input(v.object({ 'subscription-key': v.string() })),
  putV1SubscriptionsSubscriptionKeySuspend: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscription-key}/suspend',
      tags: ['Subscriptions'],
      summary: 'Suspend a subscription',
      description:
        'This REST API reference describes how to suspend an active subscription. \n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
    })
    .input(v.object({ 'subscription-key': v.string() })),
  getV1SubscriptionsSubscriptionKeyVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{subscription-key}/versions/{version}',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription by key and version',
      description:
        'This REST API reference describes how to retrieve detailed information about a specified subscription in a specified version. When you create a subscription amendment, you create a new version of the subscription. You can use this method to retrieve information about a subscription in any version.\n',
    })
    .input(
      v.object({
        'subscription-key': v.string(),
        version: v.string(),
        'charge-detail': v.optional(v.string()),
      }),
    ),
  getV1SubscriptionsSubscriptionKeyRampMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{subscriptionKey}/ramp-metrics',
      tags: ['Ramps'],
      summary: 'List ramp metrics by subscription key',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key ramp metrics about a specified subscription, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
    })
    .input(v.object({ subscriptionKey: v.string() })),
  getV1SubscriptionsSubscriptionKeyRamps: oc
    .route({
      method: 'GET',
      path: '/v1/subscriptions/{subscriptionKey}/ramps',
      tags: ['Ramps'],
      summary: 'Retrieve a ramp by subscription key',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\n Retrieves the definition of the ramp associated with a specified subscription.\n',
    })
    .input(v.object({ subscriptionKey: v.string() })),
  putV1SubscriptionsSubscriptionNumberCustomFields: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscriptionNumber}/customFields',
      tags: ['Orders'],
      summary: 'Update subscription custom fields',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates the custom fields of a specified subscription.\n',
    })
    .input(v.object({ subscriptionNumber: v.string() })),
  putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields: oc
    .route({
      method: 'PUT',
      path: '/v1/subscriptions/{subscriptionNumber}/versions/{version}/customFields',
      tags: ['Subscriptions'],
      summary: 'Update subscription custom fields of a subscription version',
      description: 'Updates the custom fields of a specified subscription version.\n',
    })
    .input(v.object({ subscriptionNumber: v.string(), version: v.string() })),
  getV1TaxationitemsId: oc
    .route({
      method: 'GET',
      path: '/v1/taxationitems/{id}',
      tags: ['Taxation Items'],
      summary: 'Retrieve a taxation item\n',
      description: 'Retrieves the information about a specific taxation item by ID.\n',
    })
    .input(v.object({ id: v.string() })),
  putV1TaxationitemsId: oc
    .route({
      method: 'PUT',
      path: '/v1/taxationitems/{id}',
      tags: ['Taxation Items'],
      summary: 'Update a taxation item',
      description: 'Updates a specific taxation item by ID.\n',
    })
    .input(v.object({ id: v.string() })),
  deleteV1TaxationitemsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/taxationitems/{id}',
      tags: ['Taxation Items'],
      summary: 'Delete a taxation item',
      description: 'Deletes a specific taxation item by ID.\n',
    })
    .input(v.object({ id: v.string() })),
  getV1TransactionsInvoicesAccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/transactions/invoices/accounts/{account-key}',
      tags: ['Transactions'],
      summary: 'List all invoices for an account',
      description:
        'Retrieves invoices for a specified account. \nInvoices are returned in reverse chronological order by **updatedDate**.\n\nFor a use case of this operation, see [View invoices](https://www.zuora.com/developer/api-guides/#View-invoices).\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getV1TransactionsPaymentsAccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/transactions/payments/accounts/{account-key}',
      tags: ['Transactions'],
      summary: 'List all payments for an account',
      description:
        'Retrieves payments for a specified account. Payments are returned in\nreverse chronological order by **updatedDate**.\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  postV1Usage: oc.route({
    method: 'POST',
    path: '/v1/usage',
    tags: ['Usage'],
    summary: 'Upload a usage file',
    description:
      "This REST API reference describes how to post or import usage data for one or more accounts in the CSV format. There are no path or query parameters. The data is uploaded using the HTTP multipart/form-data POST method and applied to the user's tenant. \n\nFor a use case of this operation, see [Upload usage records](https://www.zuora.com/developer/api-guides/#Upload-usage-records).\n\n## How this REST API Call Works\nThe content of the uploaded usage file must follow the format used by the UI import tool. It must be a comma-separated (CSV) file with a corresponding .csv extension. The length of the file name must not exceed 50 characters. The file size must not exceed 4MB. See [Downloading the Usage Template](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/Usage/C_Import_Usage_Data#Downloading_the_Usage_Template) to learn about how to download the usage file template.\n\nAt the completion of the upload, before the file contents are actually being processed, the API returns a response containing the byte count of the received file and a URL for checking the status of the import process.  Of the five possible results displayed at that URL (Pending, Processing, Completed, Canceled, and Failed) only a Completed status indicates that the import was successful.  The operation is atomic; if any record fails, the file is rejected. In that case, the entire import is rolled back and all stored data is returned to its original state.\n\nTo view the actual import status, enter the resulting status URL from the checkImportStatus response using a tool such as POSTMAN. This additional step provides more information about why the import has failed.\n\nTo manage the information after a successful upload, use the web-based UI.\n\n## Usage File Format\nThe usage file uses the following headings: \n\n| Heading         | Description   | Required |\n|-----------------|--------|----------|\n| ACCOUNT_ID      | Enter the account number, e.g., the default account number, such as A00000001, or your custom account number. Although this field is labeled as Account_Id, it is not the actual Account ID nor Account Name.  | Yes      |\n| UOM             | Enter the unit of measure. This must match the UOM for the usage. | Yes      |\n| QTY             | Enter the quantity.  | Yes      |\n| STARTDATE       | Enter the start date of the usage. This date determines the invoice item service period the associated usage is billed to. Date format is based on locale of the current user. Default date format: `MM/DD/YYYY`. | Yes |\n| ENDDATE         | Enter the end date of the usage. This is not used in calculations for usage billing and is optional. Date format is based on locale of the current user. Default date format: `MM/DD/YYYY`. <p>**Note:** The value of this column is optional, but the column header is required.</p> | No |\n| SUBSCRIPTION_ID | Enter the subscription number or subscription name. If you created the subscription in the Zuora application, Zuora created a number automatically in a format similar to A-S00000001. If you do not provide a value for this field, the associated usage will be added to all subscriptions for the specified Account that use this Unit Of Measure. If your Accounts can have multiple subscriptions and you do not want double or triple counting of usage, you must specify the Subscription or Charge ID in each usage record.  <p>**Note:** The value of this column is optional, but the column header is required.</p>  | No   |\n| CHARGE_ID       | Enter the charge number (not the charge name). You can see the charge ID, e.g., C-00000001, when you add your rate plan to your subscription and view your individual charges. If your Accounts can have multiple subscriptions and you do not want double or triple counting of usage, you must specify the specific Subscription or Charge ID in each usage record. This field is related to the Charge Number on the subscription rate plan.  <p>**Note:** The value of this column is optional, but the column header is required.</p>  | No      |\n| DESCRIPTION     | Enter a description for the charge. | No       |\n",
  }),
  getV1UsageAccountsAccountKey: oc
    .route({
      method: 'GET',
      path: '/v1/usage/accounts/{account-key}',
      tags: ['Usage'],
      summary: 'Retrieve a usage record',
      description:
        'This REST API reference describes how to retrieve usage details for an account. Usage data is returned in reverse chronological order.\n',
    })
    .input(
      v.object({
        'account-key': v.string(),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 40 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(40),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  putV1UsersUsernameAcceptAccess: oc
    .route({
      method: 'PUT',
      path: '/v1/users/{username}/accept-access',
      tags: ['Users'],
      summary: 'Multi-entity: Accept user access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nAccepts user access to an entity.\n\n## User Access Permission\nYou must make the calls as an administrator of the entity that you want to accept the user access to. \n',
    })
    .input(v.object({ username: v.string() })),
  getV1UsersUsernameAccessibleEntities: oc
    .route({
      method: 'GET',
      path: '/v1/users/{username}/accessible-entities',
      tags: ['Users'],
      summary: 'Multi-entity: List all entities that a user can access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRetrieves detailed information about all the entities that a user has permission to access.\n\n## User Access Permission\nYou can make the call as any entity user.\n',
    })
    .input(v.object({ username: v.string() })),
  putV1UsersUsernameDenyAccess: oc
    .route({
      method: 'PUT',
      path: '/v1/users/{username}/deny-access',
      tags: ['Users'],
      summary: 'Multi-entity: Deny user access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nDenies a user access to an entity. \n\n## User Access Permission\nYou must make the calls as an administrator of the entity that you want to deny the user access to.\n',
    })
    .input(v.object({ username: v.string() })),
  putV1UsersUsernameRequestAccess: oc
    .route({
      method: 'PUT',
      path: '/v1/users/{username}/request-access',
      tags: ['Users'],
      summary: 'Multi-entity: Send user access requests',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nSends access requests to the entities that a user wants to access.\n\n## User Access Permission\nYou must make the call as an administrator of the entity, in which the request user is created. Also, this administrator must have the permission to access the entities that the request user wants to access.\n',
    })
    .input(v.object({ username: v.string() })),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'List workflows',
      description: 'Retrieves a list of workflows available in your Zuora tenant.      \n',
    })
    .input(
      v.object({
        callout_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        ondemand_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        page_length: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  postWorkflowsImport: oc.route({
    method: 'POST',
    path: '/workflows/import',
    tags: ['Workflows'],
    summary: 'Import a workflow',
    description:
      'Creates a copy of a workflow using the exported JSON document of the original workflow.',
  }),
  getWorkflowsMetricsJson: oc
    .route({
      method: 'GET',
      path: '/workflows/metrics.json',
      tags: ['Workflows'],
      summary: 'Retrieve workflow task usage',
      description: 'Gets workflow task usage sorted by day within a specified time frame.\n',
    })
    .input(
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        metrics: v.string(),
      }),
    ),
  getWorkflowsTasks: oc
    .route({
      method: 'GET',
      path: '/workflows/tasks',
      tags: ['Workflows'],
      summary: 'List workflow tasks',
      description: 'Retrieves a list of workflow tasks available in your Zuora tenant.\n',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        instance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        action_type: v.optional(v.string()),
        object: v.optional(v.string()),
        object_id: v.optional(v.string()),
        call_type: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        tags: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        page_length: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  putWorkflowsTasksBatchUpdate: oc.route({
    method: 'PUT',
    path: '/workflows/tasks/batch_update',
    tags: ['Workflows'],
    summary: 'Update workflow tasks',
    description: 'Updates a group of workflow tasks.\n',
  }),
  getWorkflowsTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/workflows/tasks/{task_id}',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow task',
      description: 'Retrieves a specific workflow task by its ID.\n',
    })
    .input(v.object({ task_id: v.string() })),
  postWorkflowsTasksTaskIdRerun: oc
    .route({
      method: 'POST',
      path: '/workflows/tasks/{task_id}/rerun',
      tags: ['Workflows'],
      summary: 'Rerun a workflow task',
      description: 'Reruns a specific workflow task by its ID.\n',
    })
    .input(v.object({ task_id: v.string() })),
  getWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflow_id}',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieves information about a specific workflow by its ID.\n',
    })
    .input(v.object({ workflow_id: v.string() })),
  deleteWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflow_id}',
      tags: ['Workflows'],
      summary: 'Delete a workflow',
      description: 'Deletes a specific workflow by its ID.\n',
    })
    .input(v.object({ workflow_id: v.string() })),
  patchWorkflowsWorkflowId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/{workflow_id}',
      tags: ['Workflows'],
      summary: 'Update a workflow definition',
      description:
        'Updates the definition of a specific workflow by its ID, which allows you to [configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow) via API.\n',
    })
    .input(v.object({ workflow_id: v.string() })),
  getWorkflowsWorkflowIdExport: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflow_id}/export',
      tags: ['Workflows'],
      summary: 'Export a workflow',
      description:
        'Export a Workflow in a JSON document. This document can be used to create a copy of this workflow.',
    })
    .input(
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postWorkflowsWorkflowIdRun: oc
    .route({
      method: 'POST',
      path: '/workflows/{workflow_id}/run',
      tags: ['Workflows'],
      summary: 'Run a workflow',
      description:
        'Run a specified workflow. In the request body, you can include parameters that you want to pass to the workflow. For the parameters to be recognized and picked up by tasks in the workflow, you need to define the parameters first. \n\nTo learn about how to define parameters, see [Configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow).\n',
    })
    .input(
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
}
