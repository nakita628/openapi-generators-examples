import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ dateStr: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupSimulateGroupId = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/simulate/{groupId}',
    tags: ['Subscription Group'],
    summary: 'Get Simulation by subscription-group',
    description: 'Retrieves Subscription simulations, filtering by groupId.',
  })
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupId = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}',
    tags: ['Subscription Group'],
    summary: 'Get Subscription by groupId',
    description: 'Lists Subscription details, filtering by `groupId`.',
  })
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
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
    z.object({
      groupId: z.string().meta({ examples: ['1'] }),
      isSkipped: z.boolean(),
      item: z.array(Item1Schema).meta({ description: '' }),
      metadata: z.array(MetadatumSchema).meta({ description: '' }),
      plan: PlanSchema,
      purchaseSettings: PurchaseSettingsSchema,
      shippingAddress: ShippingAddressSchema,
      status: z.string(),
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
    z.object({
      groupId: z.string().meta({ examples: ['1'] }),
      endpoint: z.string(),
      priceAtSubscriptionDate: z.int32(),
      quantity: z.int32(),
      sellingPrice: z.int32(),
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
  .input(z.object({ groupId: z.string().meta({ examples: [''] }) }))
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
    z.object({
      groupId: z.string().meta({ examples: ['1'] }),
      additionalComponents: z.array(AdditionalComponentSchema).meta({ description: '' }),
      addressId: z.string(),
      addressName: z.string(),
      addressType: z.string(),
      city: z.string(),
      complement: z.string(),
      country: z.string(),
      formattedAddress: z.string(),
      geoCoordinate: z.array(z.int32()).meta({ description: '' }),
      neighborhood: z.string(),
      number: z.string(),
      postalCode: z.string(),
      receiverName: z.string(),
      reference: z.string(),
      state: z.string(),
      street: z.string(),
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
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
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
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdConversationMessage = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/conversation-message',
    tags: ['Subscription Group'],
    summary: 'Get Conversation Message by groupId',
    description: 'Retrieves the conversation of a given Subscription group, filtering by groupId.',
  })
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdFrequencyOptions = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/frequency-options',
    tags: ['Subscription Group'],
    summary: 'Get frequency options by groupId',
    description: 'Lists frequency options of a given Subscription group, filtering by groupId.',
  })
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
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
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsGroupGroupIdWillCreate = os
  .route({
    method: 'GET',
    path: '/subscriptions-group/{groupId}/will-create',
    tags: ['Subscription Group'],
    summary: "List 'Will create' by groupId",
    description: "Retrieves Subscription groups listed as 'will create', filtering by groupId.",
  })
  .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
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
  .input(z.object({ groupid: z.string().meta({ examples: ['1'] }), instanceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
