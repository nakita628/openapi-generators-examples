import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdditionalComponentSchema,
  Item1Schema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
} from '../components'

export const getSubscriptionsGroup = os
  .route({
    method: 'GET',
    path: '/subscriptions-group',
    tags: ['Subscription Group'],
    summary: 'List All subscription groups',
    description: 'Retrieves all subscription groups in your store.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupList = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/list',
    tags: ['Subscription Group'],
    summary: 'Get subscription group list',
    description: 'Retrieves a list of Subscription groups in your store.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupNextPurchaseDateStr = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/nextPurchase/{dateStr}',
    tags: ['Subscription Group'],
    summary: 'Get Next purchase',
    description:
      "Lists details of a given subscription group's next purchase, filtering by dateStr.",
  })
  .input(v.object({ dateStr: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupSimulateGroupId = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/simulate/{groupId}',
    tags: ['Subscription Group'],
    summary: 'Get Simulation by subscription-group',
    description: 'Retrieves Subscription simulations, filtering by groupId.',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupId = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}',
    tags: ['Subscription Group'],
    summary: 'Get Subscription by groupId',
    description: 'Lists Subscription details, filtering by `groupId`.',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsGroupGroupId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsGroupGroupIdAdditem = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdAddresses = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/addresses',
    tags: ['Subscription Group'],
    summary: 'Get addresses by groupId',
    description: 'Lists addresses linked to a given Subscription group, filtering by groupId.',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: [''] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsGroupGroupIdAddresses = os
  .route({
    method: 'POST',
    path: '/subscriptions-group/{groupId}/addresses',
    tags: ['Subscription Group'],
    summary: 'Insert Addresses by groupId',
    description: 'Insert address information of a given Subscription group, filtering by groupId.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsGroupGroupIdCancel = os
  .route({
    method: 'PATCH',
    path: '/subscriptions-group/{groupId}/cancel',
    tags: ['Subscription Group'],
    summary: 'Cancel Subscription by groupId',
    description: 'Cancels Subscription by `groupId`',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdConfig = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/config',
    tags: ['Subscription Group'],
    summary: "List Subscription group's Configuration",
    description:
      "Retrieves details about a given subscription group's configuration, filtering by groupId.",
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdConversationMessage = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/conversation-message',
    tags: ['Subscription Group'],
    summary: 'Get Conversation Message by groupId',
    description: 'Retrieves the conversation of a given Subscription group, filtering by groupId.',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdFrequencyOptions = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/frequency-options',
    tags: ['Subscription Group'],
    summary: 'Get frequency options by groupId',
    description: 'Lists frequency options of a given Subscription group, filtering by groupId.',
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdPaymentSystems = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/payment-systems',
    tags: ['Subscription Group'],
    summary: 'Get payment System by groupId',
    description:
      "Retrieves payment system's information of a given Subscription group, filtering by groupId.",
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdWillCreate = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/will-create',
    tags: ['Subscription Group'],
    summary: "List 'Will create' by groupId",
    description: "Retrieves Subscription groups listed as 'will create', filtering by groupId.",
  })
  .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsGroupGroupidInstancesInstanceIdRetry = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
