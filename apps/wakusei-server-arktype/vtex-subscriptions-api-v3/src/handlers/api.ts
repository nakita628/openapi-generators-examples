import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PlanThinRequestSchema,
  PurchaseSettingsThinRequestSchema,
  ReportResponseSchema,
  SettingsSchema,
  ShippingAddressSchema,
  SimulateResponseVOSchema,
  StorePlanSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupRequestSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionReportSchema,
} from '../components'

export const getApiRnsPubCycles = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/cycles',
    tags: ['Cycles'],
    summary: 'List cycles',
    description: 'List cycles filtering by some arguments.',
  })
  .input(
    type({
      'beginDate?': type('string | null'),
      'endDate?': type('string | null'),
      'subscriptionId?': type('string | null'),
      'customerEmail?': type('string | null'),
      'status?': type('string | null'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SubscriptionCycleResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubCyclesCycleId = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/cycles/{cycleId}',
    tags: ['Cycles'],
    summary: 'Get cycle details',
    description: 'Retrieve a specific cycle by its ID.',
  })
  .input(type({ cycleId: type('string | null') }))
  .output(SubscriptionCycleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPubCyclesCycleIdRetry = os
  .route({
    method: 'POST',
    path: '/api/rns/pub/cycles/{cycleId}/retry',
    tags: ['Cycles'],
    summary: 'Retry cycle',
    description:
      'Every subscription order has an execution count called cycle, which determines the position of an order counting from when the shopper subscribed. This endpoint reruns a cycle that is currently in error state.',
  })
  .input(type({ cycleId: type('string | null') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/subscriptions',
    tags: ['Subscriptions'],
    summary: 'List subscriptions',
    description: 'List subscriptions filtering by some arguments.',
    successDescription: 'Requested subscriptions',
  })
  .input(
    type({
      'customerEmail?': type('string | null'),
      'status?': type('string | null'),
      'addressId?': type('string | null'),
      'paymentId?': type('string | null'),
      'planId?': type('string | null'),
      'nextPurchaseDate?': type('string | null'),
      'originalOrderId?': type('string | null'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SubscriptionGroupResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPubSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/rns/pub/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Create subscription',
    description: 'Create a new subscription.',
    successStatus: 201,
    successDescription: 'Subscription created',
  })
  .input(SubscriptionGroupRequestSchema)
  .output(SubscriptionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPubSubscriptionsSimulate = os
  .route({
    method: 'POST',
    path: '/api/rns/pub/subscriptions/simulate',
    tags: ['Subscriptions'],
    summary: 'Calculate the current prices for the provided subscription template',
    description:
      'Simulates an order made by subscriptions on checkout and retrieves the current price for items and shipping.',
    successDescription: 'Simulation result',
  })
  .input(SubscriptionGroupRequestSchema)
  .output(SimulateResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/subscriptions/{id}',
    tags: ['Subscriptions'],
    summary: 'Get subscription details',
    description: 'Retrieve a specific subscription by its ID.',
    successDescription: 'Requested subscription',
  })
  .input(type({ id: type('string | null') }))
  .output(SubscriptionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiRnsPubSubscriptionsId = os
  .route({
    method: 'PATCH',
    path: '/api/rns/pub/subscriptions/{id}',
    tags: ['Subscriptions'],
    summary: 'Update subscription',
    description: 'Update a specific subscription.',
    successDescription: 'Subscription successfully updated',
  })
  .input(
    type({
      id: type('string'),
      'isSkipped?': type('boolean | null').describe(
        'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
      ),
      'plan?': PlanThinRequestSchema,
      'purchaseSettings?': PurchaseSettingsThinRequestSchema,
      'shippingAddress?': ShippingAddressSchema,
      'status?': type('string | null').describe(
        'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
      ),
      'title?': type('string | null').describe('Name of the subscription.'),
    }),
  )
  .output(SubscriptionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPubSubscriptionsIdItems = os
  .route({
    method: 'POST',
    path: '/api/rns/pub/subscriptions/{id}/items',
    tags: ['Subscriptions'],
    summary: 'Add item to subscription',
    description: 'Add a new item to a given subscription.',
    successDescription: 'Subscription successfully updated',
  })
  .input(
    type({
      id: type('string | null'),
      'manualPrice?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Manual price.'),
      'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Amount of units in the cart.',
      ),
      'skuId?': type('string | null').describe('SKU ID.'),
    }),
  )
  .output(SubscriptionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRnsPubSubscriptionsIdItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/api/rns/pub/subscriptions/{id}/items/{itemId}',
    tags: ['Subscriptions'],
    summary: 'Remove items from a subscription.',
    description: 'Removes a specific item from a given subscription',
    successDescription: 'Success',
  })
  .input(type({ id: type('string | null'), itemId: type('string | null') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiRnsPubSubscriptionsIdItemsItemId = os
  .route({
    method: 'PATCH',
    path: '/api/rns/pub/subscriptions/{id}/items/{itemId}',
    tags: ['Subscriptions'],
    summary: 'Edit items on a subscription.',
    description: 'Edit a given item on a specific subscription',
    successDescription: 'Subscription updated',
  })
  .input(
    type({
      id: type('string | null'),
      itemId: type('string | null'),
      'isSkipped?': type('boolean | null'),
      'manualPrice?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Manual price.'),
      'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Amount of units in the cart.',
      ),
      'status?': type('string | null'),
    }),
  )
  .output(SubscriptionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPubSubscriptionsIdSimulate = os
  .route({
    method: 'POST',
    path: '/api/rns/pub/subscriptions/{id}/simulate',
    tags: ['Subscriptions'],
    summary: 'Calculate the current prices for a specific subscription',
    description:
      'Simulates an order made by the specific subscription on checkout and retrieves the current price for items and shipping.',
    successDescription: 'Simulation result',
  })
  .input(type({ id: type('string | null') }))
  .output(SimulateResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubSubscriptionsSubscriptionIdConversationMessage = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/subscriptions/{subscriptionId}/conversation-message',
    tags: ['Subscriptions'],
    summary: 'Get conversation messages',
    description:
      'Retrieve all conversation messages sent to a customer regarding a given subscription.',
  })
  .input(type({ subscriptionId: type('string') }))
  .output(
    type(
      type({
        'attachmentNames?': type('string[]').describe('Attachment names.'),
        'body?': type('string').describe("HTML content of the message's body."),
        'date?': type('string').describe('Date of message.'),
        'firstWords?': type('string').describe('First words of the message text.'),
        'from?': type({
          'aliasMaskType?': type('string').describe('Alias mask type.'),
          'conversationRelatedTo?': type('string').describe(
            'ID of the subscription related to the message.',
          ),
          'conversationSubject?': type('string').describe('Subject of conversation.'),
          'email?': type('string').describe('Email address.'),
          'emailAlias?': type('string').describe('Email alias.'),
          'name?': type('string').describe('Name.'),
          'role?': type('string').describe('Role.'),
        }).describe('Information regarding the message sender.'),
        'hasAttachment?': type('boolean').describe(
          'Indicates whether the message has at least one attachment.',
        ),
        'id?': type('string').describe('Message ID'),
        'subject?': type('string').describe('Message subject.'),
        'to?': type(
          type({
            'aliasMaskType?': type('string').describe('Alias mask type.'),
            'conversationRelatedTo?': type('string').describe(
              'ID of the subscription related to the message.',
            ),
            'conversationSubject?': type('string').describe('Subject of conversation.'),
            'email?': type('string').describe('Email address.'),
            'emailAlias?': type('string').describe('Email alias.'),
            'name?': type('string').describe('Name.'),
            'role?': type('string').describe('Role.'),
          }),
        )
          .array()
          .describe('Information regarding the message receivers.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPvtPlans = os
  .route({
    method: 'GET',
    path: '/api/rns/pvt/plans',
    tags: ['Plans'],
    summary: 'List plans',
    description: 'List plans filtering by some arguments.',
    successDescription: 'Requested plans',
  })
  .input(
    type({
      'periodicity?': type('string | null'),
      'interval?': type('string | null'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(StorePlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPvtPlansId = os
  .route({
    method: 'GET',
    path: '/api/rns/pvt/plans/{id}',
    tags: ['Plans'],
    summary: 'Get plan details',
    description: 'This endpoint retrieves a specific plan by its ID.',
    successDescription: 'Requested plan',
  })
  .input(type({ id: type('string | null') }))
  .output(StorePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPvtReports = os
  .route({
    method: 'GET',
    path: '/api/rns/pvt/reports',
    tags: ['Reports'],
    summary: 'List report templates',
    description: 'List all report templates available.',
    successDescription: 'Requested report templates',
  })
  .output(type(SubscriptionReportSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsPvtReportsReportNameDocuments = os
  .route({
    method: 'POST',
    path: '/api/rns/pvt/reports/{reportName}/documents',
    tags: ['Reports'],
    summary: 'Generate report',
    description:
      'This endpoint creates a new report in the format of a CSV file and sends it via email. You can generate one of the following reports: \n\n - subscriptionsWithStatus \n\n - subscriptionsScheduledBetweenDate \n\n - subscriptionsUpdatedBetweenDate \n\n - subscriptionsCreatedBetweenDate \n\n - executionsBetweenDate',
    successDescription: 'Requested report',
  })
  .input(
    type({
      reportName: type('string | null'),
      'email?': type('string'),
      'beginDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(ReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPvtReportsReportNameDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/api/rns/pvt/reports/{reportName}/documents/{documentId}',
    tags: ['Reports'],
    summary: 'Get report document details',
    description: 'Retrieve a specific report document by its Id.',
    successDescription: 'Requested report document',
  })
  .input(type({ reportName: type('string | null'), documentId: type('string | null') }))
  .output(ReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsSettings = os
  .route({
    method: 'GET',
    path: '/api/rns/settings',
    tags: ['Settings'],
    summary: 'Get Subscription Settings',
    description: 'List the details of the settings of a given subscription.',
  })
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRnsSettings = os
  .route({
    method: 'POST',
    path: '/api/rns/settings',
    tags: ['Settings'],
    summary: 'Edit Subscriptions settings',
    description: 'Edits Subscriptions settings in your store.',
  })
  .input(SettingsSchema)
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
