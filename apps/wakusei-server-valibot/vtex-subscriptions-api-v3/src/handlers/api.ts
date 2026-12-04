import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      beginDate: v.optional(v.nullable(v.string())),
      endDate: v.optional(v.nullable(v.string())),
      subscriptionId: v.optional(v.nullable(v.string())),
      customerEmail: v.optional(v.nullable(v.string())),
      status: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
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
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
    }),
  )
  .output(v.array(SubscriptionCycleResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubCyclesCycleId = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/cycles/{cycleId}',
    tags: ['Cycles'],
    summary: 'Get cycle details',
    description: 'Retrieve a specific cycle by its ID.',
  })
  .input(v.object({ cycleId: v.nullable(v.string()) }))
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
  .input(v.object({ cycleId: v.nullable(v.string()) }))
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
    v.object({
      customerEmail: v.optional(v.nullable(v.string())),
      status: v.optional(v.nullable(v.string())),
      addressId: v.optional(v.nullable(v.string())),
      paymentId: v.optional(v.nullable(v.string())),
      planId: v.optional(v.nullable(v.string())),
      nextPurchaseDate: v.optional(v.nullable(v.string())),
      originalOrderId: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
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
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
    }),
  )
  .output(v.array(SubscriptionGroupResponseSchema))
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
  .input(v.object({ id: v.nullable(v.string()) }))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['4002961'] })),
      isSkipped: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      plan: v.optional(PlanThinRequestSchema),
      purchaseSettings: v.optional(PurchaseSettingsThinRequestSchema),
      shippingAddress: v.optional(ShippingAddressSchema),
      status: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
          ),
          v.metadata({ examples: ['ACTIVE'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Name of the subscription.'),
          v.metadata({ examples: ['catFood'] }),
        ),
      ),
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
    v.object({
      id: v.nullable(v.string()),
      manualPrice: v.optional(
        v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            null,
          ),
          v.description('Manual price.'),
          v.metadata({ examples: [40] }),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Amount of units in the cart.'),
          v.metadata({ examples: [5] }),
        ),
      ),
      skuId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('SKU ID.'), v.metadata({ examples: ['12'] })),
      ),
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
  .input(v.object({ id: v.nullable(v.string()), itemId: v.nullable(v.string()) }))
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
    v.object({
      id: v.nullable(v.string()),
      itemId: v.nullable(v.string()),
      isSkipped: v.optional(v.nullable(v.boolean())),
      manualPrice: v.optional(
        v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            null,
          ),
          v.description('Manual price.'),
          v.metadata({ examples: [40] }),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Amount of units in the cart.'),
          v.metadata({ examples: [5] }),
        ),
      ),
      status: v.optional(v.nullable(v.string())),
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
  .input(v.object({ id: v.nullable(v.string()) }))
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
  .input(v.object({ subscriptionId: v.optional(v.string(), '123456789abc') }))
  .output(
    v.array(
      v.partial(
        v.object({
          attachmentNames: v.pipe(v.array(v.string()), v.description('Attachment names.')),
          body: v.pipe(v.string(), v.description("HTML content of the message's body.")),
          date: v.pipe(v.string(), v.description('Date of message.')),
          firstWords: v.pipe(v.string(), v.description('First words of the message text.')),
          from: v.pipe(
            v.partial(
              v.object({
                aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                conversationRelatedTo: v.pipe(
                  v.string(),
                  v.description('ID of the subscription related to the message.'),
                ),
                conversationSubject: v.pipe(v.string(), v.description('Subject of conversation.')),
                email: v.pipe(v.string(), v.description('Email address.')),
                emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                name: v.pipe(v.string(), v.description('Name.')),
                role: v.pipe(v.string(), v.description('Role.')),
              }),
            ),
            v.description('Information regarding the message sender.'),
          ),
          hasAttachment: v.pipe(
            v.boolean(),
            v.description('Indicates whether the message has at least one attachment.'),
          ),
          id: v.pipe(v.string(), v.description('Message ID')),
          subject: v.pipe(v.string(), v.description('Message subject.')),
          to: v.pipe(
            v.array(
              v.partial(
                v.object({
                  aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                  conversationRelatedTo: v.pipe(
                    v.string(),
                    v.description('ID of the subscription related to the message.'),
                  ),
                  conversationSubject: v.pipe(
                    v.string(),
                    v.description('Subject of conversation.'),
                  ),
                  email: v.pipe(v.string(), v.description('Email address.')),
                  emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                  name: v.pipe(v.string(), v.description('Name.')),
                  role: v.pipe(v.string(), v.description('Role.')),
                }),
              ),
            ),
            v.description('Information regarding the message receivers.'),
          ),
        }),
      ),
    ),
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
    v.object({
      periodicity: v.optional(v.nullable(v.string())),
      interval: v.optional(v.nullable(v.string())),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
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
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
    }),
  )
  .output(v.array(StorePlanSchema))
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
  .input(v.object({ id: v.nullable(v.string()) }))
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
  .output(v.array(SubscriptionReportSchema))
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
    v.object({
      reportName: v.nullable(v.string()),
      email: v.optional(v.optional(v.string(), 'receiver@email.com')),
      beginDate: v.optional(v.optional(v.string(), '2022-09-01')),
      endDate: v.optional(v.optional(v.string(), '2022-10-01')),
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
  .input(v.object({ reportName: v.nullable(v.string()), documentId: v.nullable(v.string()) }))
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
