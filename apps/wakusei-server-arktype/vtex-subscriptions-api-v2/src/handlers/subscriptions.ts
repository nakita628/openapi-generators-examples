import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ItemSchema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: "Retrieve customer's subscriptions",
    description:
      "Retrieves details of a given customer's subscriptions, searching by that customer's `customerId`.",
  })
  .input(type({ customerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsList = os
  .route({
    method: 'GET',
    path: '/subscriptions/list',
    tags: ['Subscriptions'],
    summary: 'Get Subscription List',
    description: 'Retrieves a list of Subscriptions linked to your store.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Retrieve subscription by ID',
    description: "Lists Subscription's details, searching by `subscriptionId`.",
  })
  .input(type({ subscriptionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Update Subscriptions by SubscriptionId',
    description:
      'Update, add or alter information of a given Subscription, filtering by `subscriptionId`.',
  })
  .input(
    type({
      subscriptionId: type('string'),
      isSkipped: type('boolean'),
      item: ItemSchema,
      metadata: type(MetadatumSchema).array().describe(''),
      plan: PlanSchema,
      purchaseSettings: PurchaseSettingsSchema,
      shippingAddress: ShippingAddressSchema,
      status: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdAddresses = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscriptionId}/addresses',
    tags: ['Subscriptions'],
    summary: 'Insert Addresses for Subscription',
    description: "Inserts address's information to complement the Subscription details.",
  })
  .input(type({ subscriptionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsSubscriptionIdCancel = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{subscriptionId}/cancel',
    tags: ['Subscriptions'],
    summary: 'Cancel Subscriptions by SubscriptionId',
    description:
      'Cancels all Subscriptions of a subscription group. This operation does not have a rollback. Once cancelled, it cannot be re-activated',
  })
  .input(type({ subscriptionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdFrequencyOptions = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/frequency-options',
    tags: ['Subscriptions'],
    summary: 'Get frequency options by subscriptionId',
    description: 'Lists frequency options for the Subscription, filtering by `subscriptionId`.',
  })
  .input(type({ subscriptionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
