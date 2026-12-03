import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(SubscriptionInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Get infos of a specific subscription.',
    successDescription: 'Success',
  })
  .input(type({ subscriptionId: type('string') }))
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
  .input(type({ subscriptionId: type('string') }))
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
  .input(type({ subscriptionId: type('string') }))
  .output(type(SubscriptionFeatureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdPrepaidBalance = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/prepaidBalance',
    tags: ['Prepaid'],
    summary: "Get a subscription's current prepaid balance.",
    successDescription: 'Success',
  })
  .input(type({ subscriptionId: type('string') }))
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
  .input(type({ subscriptionId: type('string') }))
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
    type({
      subscriptionId: type('string'),
      'topUpAmount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'topUpEnabled?': type('boolean'),
      'topUpLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ subscriptionId: type('string') }))
  .output(type(PrepaidTransactionInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSubscriptionIdProfile = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{subscriptionId}/profile',
    tags: ['Subscriptions'],
    summary: 'Updates a subscriptions profile.',
    successDescription: 'Success',
  })
  .input(type({ subscriptionId: type('string'), 'name?': type('string | null') }))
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
  .input(type({ subscriptionId: type('string') }))
  .output(type(TeamInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUserLicenses = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}/userLicenses',
    tags: ['Subscriptions'],
    summary: "Gets a subscription's user licenses.",
    successDescription: 'Success',
  })
  .input(type({ subscriptionId: type('string') }))
  .output(UserLicenseInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
