import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdditionalComponentSchema,
  Item1Schema,
  ItemSchema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  SettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
} from './components'

export const contract = {
  getReportReportStatusReportId: oc
    .route({
      method: 'GET',
      path: '/report/reportStatus/{reportId}',
      tags: ['Report'],
      summary: 'Get report status by ID',
      description: "Retrieves the Subscription's report status, filtering by its reportId.",
    })
    .input(v.object({ reportId: v.string() })),
  getReportSubscriptionsByDate: oc
    .route({
      method: 'GET',
      path: '/report/subscriptionsByDate',
      tags: ['Report'],
      summary: 'Retrieve Subscription report by date',
      description:
        'Retrieves a report with the subscriptions created at the date interval requested',
    })
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
  getReportSubscriptionsByStatus: oc
    .route({
      method: 'GET',
      path: '/report/subscriptionsByStatus',
      tags: ['Report'],
      summary: 'Retrieve Subscription report by Status',
      description:
        "Retrieves Subscriptions' reports, filtering by status. The report will be sent by email, to the address inserted in the API's path.",
    })
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        status: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [1],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getReportSubscriptionsOrderByDate: oc
    .route({
      method: 'GET',
      path: '/report/subscriptionsOrderByDate',
      tags: ['Report'],
      summary: 'Retrieve Subscription report by order date',
      description:
        'Retrieves a report regarding the Subscriptions created during the date interval of orders.',
    })
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
  getReportSubscriptionsScheduled: oc
    .route({
      method: 'GET',
      path: '/report/subscriptionsScheduled',
      tags: ['Report'],
      summary: 'Retrieve Subscription report by schedule',
      description:
        'Retrieves a report regarding the Subscriptions scheduled to execute at the date interval requested',
    })
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
  getReportSubscriptionsUpdated: oc
    .route({
      method: 'GET',
      path: '/report/subscriptionsUpdated',
      tags: ['Report'],
      summary: 'Request report by update',
      description:
        "Retrieves a report regarding Subscriptions updated in the date interval chosen. The report will be sent by email, to the address inserted in the API's path.",
    })
    .input(
      v.object({
        requesterEmail: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })),
        beginDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190101],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190101] }),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [20190701],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [20190701] }),
        ),
      }),
    ),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Get Subscriptions Settings',
      description: 'Lists the current Subscriptions settings in your store.',
    })
    .output(SettingsSchema),
  postSettings: oc
    .route({
      method: 'POST',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Edit Subscriptions settings',
      description: 'Edits Subscriptions settings in your store.',
    })
    .input(SettingsSchema)
    .output(SettingsSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['Subscriptions'],
      summary: "Retrieve customer's subscriptions",
      description:
        "Retrieves details of a given customer's subscriptions, searching by that customer's `customerId`.",
    })
    .input(
      v.object({ customerId: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })) }),
    ),
  getSubscriptionsGroup: oc.route({
    method: 'GET',
    path: '/subscriptions-group',
    tags: ['Subscription Group'],
    summary: 'List All subscription groups',
    description: 'Retrieves all subscription groups in your store.',
  }),
  getSubscriptionsGroupList: oc.route({
    method: 'GET',
    path: '/subscriptions-group/list',
    tags: ['Subscription Group'],
    summary: 'Get subscription group list',
    description: 'Retrieves a list of Subscription groups in your store.',
  }),
  getSubscriptionsGroupNextPurchaseDateStr: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/nextPurchase/{dateStr}',
      tags: ['Subscription Group'],
      summary: 'Get Next purchase',
      description:
        "Lists details of a given subscription group's next purchase, filtering by dateStr.",
    })
    .input(v.object({ dateStr: v.string() })),
  getSubscriptionsGroupSimulateGroupId: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/simulate/{groupId}',
      tags: ['Subscription Group'],
      summary: 'Get Simulation by subscription-group',
      description: 'Retrieves Subscription simulations, filtering by groupId.',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupId: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}',
      tags: ['Subscription Group'],
      summary: 'Get Subscription by groupId',
      description: 'Lists Subscription details, filtering by `groupId`.',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  patchSubscriptionsGroupGroupId: oc
    .route({
      method: 'PATCH',
      path: '/subscriptions-group/{groupId}',
      tags: ['Subscription Group'],
      summary: 'Update Subscription by groupId',
      description: 'Updates a Subscription by `groupId`.',
    })
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        isSkipped: v.boolean(),
        item: v.pipe(v.array(Item1Schema), v.description('')),
        metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
        plan: PlanSchema,
        purchaseSettings: PurchaseSettingsSchema,
        shippingAddress: ShippingAddressSchema,
        status: v.string(),
      }),
    ),
  postSubscriptionsGroupGroupIdAdditem: oc
    .route({
      method: 'POST',
      path: '/subscriptions-group/{groupId}/additem',
      tags: ['Subscription Group'],
      summary: 'Add Subscription item by groupId',
      description: 'Adds an SKU to a given Subscription, filtering by groupId.',
    })
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        endpoint: v.string(),
        priceAtSubscriptionDate: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        sellingPrice: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sku: SkuSchema,
      }),
    ),
  getSubscriptionsGroupGroupIdAddresses: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/addresses',
      tags: ['Subscription Group'],
      summary: 'Get addresses by groupId',
      description: 'Lists addresses linked to a given Subscription group, filtering by groupId.',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: [''] })) })),
  postSubscriptionsGroupGroupIdAddresses: oc
    .route({
      method: 'POST',
      path: '/subscriptions-group/{groupId}/addresses',
      tags: ['Subscription Group'],
      summary: 'Insert Addresses by groupId',
      description:
        'Insert address information of a given Subscription group, filtering by groupId.',
    })
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        additionalComponents: v.pipe(v.array(AdditionalComponentSchema), v.description('')),
        addressId: v.string(),
        addressName: v.string(),
        addressType: v.string(),
        city: v.string(),
        complement: v.string(),
        country: v.string(),
        formattedAddress: v.string(),
        geoCoordinate: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(''),
        ),
        neighborhood: v.string(),
        number: v.string(),
        postalCode: v.string(),
        receiverName: v.string(),
        reference: v.string(),
        state: v.string(),
        street: v.string(),
      }),
    ),
  patchSubscriptionsGroupGroupIdCancel: oc
    .route({
      method: 'PATCH',
      path: '/subscriptions-group/{groupId}/cancel',
      tags: ['Subscription Group'],
      summary: 'Cancel Subscription by groupId',
      description: 'Cancels Subscription by `groupId`',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupIdConfig: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/config',
      tags: ['Subscription Group'],
      summary: "List Subscription group's Configuration",
      description:
        "Retrieves details about a given subscription group's configuration, filtering by groupId.",
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupIdConversationMessage: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/conversation-message',
      tags: ['Subscription Group'],
      summary: 'Get Conversation Message by groupId',
      description:
        'Retrieves the conversation of a given Subscription group, filtering by groupId.',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupIdFrequencyOptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/frequency-options',
      tags: ['Subscription Group'],
      summary: 'Get frequency options by groupId',
      description: 'Lists frequency options of a given Subscription group, filtering by groupId.',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupIdPaymentSystems: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/payment-systems',
      tags: ['Subscription Group'],
      summary: 'Get payment System by groupId',
      description:
        "Retrieves payment system's information of a given Subscription group, filtering by groupId.",
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsGroupGroupIdWillCreate: oc
    .route({
      method: 'GET',
      path: '/subscriptions-group/{groupId}/will-create',
      tags: ['Subscription Group'],
      summary: "List 'Will create' by groupId",
      description: "Retrieves Subscription groups listed as 'will create', filtering by groupId.",
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  postSubscriptionsGroupGroupidInstancesInstanceIdRetry: oc
    .route({
      method: 'POST',
      path: '/subscriptions-group/{groupid}/instances/{instanceId}/retry',
      tags: ['Subscription Group'],
      summary: 'Retry subscription by groupId',
      description:
        'Permits the retry of a Subscription group, via API, filtering by groupId and instanceId.',
    })
    .input(
      v.object({
        groupid: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        instanceId: v.string(),
      }),
    ),
  getSubscriptionsList: oc.route({
    method: 'GET',
    path: '/subscriptions/list',
    tags: ['Subscriptions'],
    summary: 'Get Subscription List',
    description: 'Retrieves a list of Subscriptions linked to your store.',
  }),
  getSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Retrieve subscription by ID',
      description: "Lists Subscription's details, searching by `subscriptionId`.",
    })
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  patchSubscriptionsSubscriptionId: oc
    .route({
      method: 'PATCH',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Update Subscriptions by SubscriptionId',
      description:
        'Update, add or alter information of a given Subscription, filtering by `subscriptionId`.',
    })
    .input(
      v.object({
        subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        isSkipped: v.boolean(),
        item: ItemSchema,
        metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
        plan: PlanSchema,
        purchaseSettings: PurchaseSettingsSchema,
        shippingAddress: ShippingAddressSchema,
        status: v.string(),
      }),
    ),
  postSubscriptionsSubscriptionIdAddresses: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{subscriptionId}/addresses',
      tags: ['Subscriptions'],
      summary: 'Insert Addresses for Subscription',
      description: "Inserts address's information to complement the Subscription details.",
    })
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  patchSubscriptionsSubscriptionIdCancel: oc
    .route({
      method: 'PATCH',
      path: '/subscriptions/{subscriptionId}/cancel',
      tags: ['Subscriptions'],
      summary: 'Cancel Subscriptions by SubscriptionId',
      description:
        'Cancels all Subscriptions of a subscription group. This operation does not have a rollback. Once cancelled, it cannot be re-activated',
    })
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getSubscriptionsSubscriptionIdFrequencyOptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}/frequency-options',
      tags: ['Subscriptions'],
      summary: 'Get frequency options by subscriptionId',
      description: 'Lists frequency options for the Subscription, filtering by `subscriptionId`.',
    })
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
}
