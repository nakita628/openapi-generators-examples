import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChannelPriceInfoSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  TeamInfoSchema,
  UserLicenseInfoSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Get infos of all available/managed subscriptions.',
    successDescription: 'Success',
  })
  .output(z.array(SubscriptionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Get infos of a specific subscription.',
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(SubscriptionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdChannelPrices = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/channelPrices',
    tags: ['Subscriptions'],
    summary: "Returns the subscription's channel price information.",
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(ChannelPriceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdFeatures = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/features',
    tags: ['Subscriptions'],
    summary: 'Returns the features of a specified subscription.',
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(z.array(SubscriptionFeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdPrepaidBalance = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/prepaidBalance',
    tags: ['Prepaid'],
    summary: "Get a subscription's current prepaid balance.",
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(PrepaidBalanceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdPrepaidSettings = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/prepaidSettings',
    tags: ['Prepaid'],
    summary: "Get a subscription's current prepaid settings.",
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(PrepaidSettingsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSubscriptionIdPrepaidSettings = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{subscriptionId}/prepaidSettings',
    tags: ['Prepaid'],
    summary: "Update a subscription's current prepaid settings.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      subscriptionId: z.string(),
      topUpAmount: z.int32().exactOptional(),
      topUpEnabled: z.boolean().exactOptional(),
      topUpLimit: z.int32().exactOptional(),
    }),
  )
  .output(PrepaidSettingsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdPrepaidTransactions = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/prepaidTransactions',
    tags: ['Prepaid'],
    summary: "Get a subscription's prepaid transactions.",
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(z.array(PrepaidTransactionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSubscriptionIdProfile = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{subscriptionId}/profile',
    tags: ['Subscriptions'],
    summary: 'Updates a subscriptions profile.',
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string(), name: z.string().nullable().exactOptional() }))
  .output(SubscriptionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdTeams = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/teams',
    tags: ['Teams'],
    summary: 'Get infos for all teams of the subscription.',
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(z.array(TeamInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUserLicenses = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/userLicenses',
    tags: ['Subscriptions'],
    summary: "Gets a subscription's user licenses.",
    successDescription: 'Success',
  })
  .input(z.object({ subscriptionId: z.string() }))
  .output(UserLicenseInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
