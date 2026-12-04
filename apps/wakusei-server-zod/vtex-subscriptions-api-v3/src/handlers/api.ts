import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      beginDate: z.string().nullable().exactOptional(),
      endDate: z.string().nullable().exactOptional(),
      subscriptionId: z.string().nullable().exactOptional(),
      customerEmail: z.string().nullable().exactOptional(),
      status: z.string().nullable().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(SubscriptionCycleResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRnsPubCyclesCycleId = os
  .route({
    method: 'GET',
    path: '/api/rns/pub/cycles/{cycleId}',
    tags: ['Cycles'],
    summary: 'Get cycle details',
    description: 'Retrieve a specific cycle by its ID.',
  })
  .input(z.object({ cycleId: z.string().nullable() }))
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
  .input(z.object({ cycleId: z.string().nullable() }))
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
    z.object({
      customerEmail: z.string().nullable().exactOptional(),
      status: z.string().nullable().exactOptional(),
      addressId: z.string().nullable().exactOptional(),
      paymentId: z.string().nullable().exactOptional(),
      planId: z.string().nullable().exactOptional(),
      nextPurchaseDate: z.string().nullable().exactOptional(),
      originalOrderId: z.string().nullable().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(SubscriptionGroupResponseSchema))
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
  .input(z.object({ id: z.string().nullable() }))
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
    z.object({
      id: z.string().meta({ examples: ['4002961'] }),
      isSkipped: z
        .boolean()
        .nullable()
        .meta({
          description:
            'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
          examples: [false],
        })
        .exactOptional(),
      plan: PlanThinRequestSchema.exactOptional(),
      purchaseSettings: PurchaseSettingsThinRequestSchema.exactOptional(),
      shippingAddress: ShippingAddressSchema.exactOptional(),
      status: z
        .string()
        .nullable()
        .meta({
          description:
            'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
          examples: ['ACTIVE'],
        })
        .exactOptional(),
      title: z
        .string()
        .nullable()
        .meta({ description: 'Name of the subscription.', examples: ['catFood'] })
        .exactOptional(),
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
    z.object({
      id: z.string().nullable(),
      manualPrice: z
        .int32()
        .nullable()
        .default(null)
        .meta({ description: 'Manual price.', examples: [40] })
        .exactOptional(),
      quantity: z
        .int32()
        .meta({ description: 'Amount of units in the cart.', examples: [5] })
        .exactOptional(),
      skuId: z
        .string()
        .nullable()
        .meta({ description: 'SKU ID.', examples: ['12'] })
        .exactOptional(),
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
  .input(z.object({ id: z.string().nullable(), itemId: z.string().nullable() }))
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
    z.object({
      id: z.string().nullable(),
      itemId: z.string().nullable(),
      isSkipped: z.boolean().nullable().exactOptional(),
      manualPrice: z
        .int32()
        .nullable()
        .default(null)
        .meta({ description: 'Manual price.', examples: [40] })
        .exactOptional(),
      quantity: z
        .int32()
        .meta({ description: 'Amount of units in the cart.', examples: [5] })
        .exactOptional(),
      status: z.string().nullable().exactOptional(),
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
  .input(z.object({ id: z.string().nullable() }))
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
  .input(z.object({ subscriptionId: z.string().default('123456789abc') }))
  .output(
    z.array(
      z.object({
        attachmentNames: z
          .array(z.string())
          .meta({ description: 'Attachment names.' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: "HTML content of the message's body." })
          .exactOptional(),
        date: z.string().meta({ description: 'Date of message.' }).exactOptional(),
        firstWords: z
          .string()
          .meta({ description: 'First words of the message text.' })
          .exactOptional(),
        from: z
          .object({
            aliasMaskType: z.string().meta({ description: 'Alias mask type.' }).exactOptional(),
            conversationRelatedTo: z
              .string()
              .meta({ description: 'ID of the subscription related to the message.' })
              .exactOptional(),
            conversationSubject: z
              .string()
              .meta({ description: 'Subject of conversation.' })
              .exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            emailAlias: z.string().meta({ description: 'Email alias.' }).exactOptional(),
            name: z.string().meta({ description: 'Name.' }).exactOptional(),
            role: z.string().meta({ description: 'Role.' }).exactOptional(),
          })
          .meta({ description: 'Information regarding the message sender.' })
          .exactOptional(),
        hasAttachment: z
          .boolean()
          .meta({ description: 'Indicates whether the message has at least one attachment.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Message ID' }).exactOptional(),
        subject: z.string().meta({ description: 'Message subject.' }).exactOptional(),
        to: z
          .array(
            z.object({
              aliasMaskType: z.string().meta({ description: 'Alias mask type.' }).exactOptional(),
              conversationRelatedTo: z
                .string()
                .meta({ description: 'ID of the subscription related to the message.' })
                .exactOptional(),
              conversationSubject: z
                .string()
                .meta({ description: 'Subject of conversation.' })
                .exactOptional(),
              email: z.string().meta({ description: 'Email address.' }).exactOptional(),
              emailAlias: z.string().meta({ description: 'Email alias.' }).exactOptional(),
              name: z.string().meta({ description: 'Name.' }).exactOptional(),
              role: z.string().meta({ description: 'Role.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information regarding the message receivers.' })
          .exactOptional(),
      }),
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
    z.object({
      periodicity: z.string().nullable().exactOptional(),
      interval: z.string().nullable().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(StorePlanSchema))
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
  .input(z.object({ id: z.string().nullable() }))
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
  .output(z.array(SubscriptionReportSchema))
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
    z.object({
      reportName: z.string().nullable(),
      email: z.string().default('receiver@email.com').exactOptional(),
      beginDate: z.string().default('2022-09-01').exactOptional(),
      endDate: z.string().default('2022-10-01').exactOptional(),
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
  .input(z.object({ reportName: z.string().nullable(), documentId: z.string().nullable() }))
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
