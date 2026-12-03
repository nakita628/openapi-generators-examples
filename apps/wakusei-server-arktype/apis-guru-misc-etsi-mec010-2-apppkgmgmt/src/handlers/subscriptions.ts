import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionLinkListSchema,
  AppPkgSubscriptionSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['app-pkgm'],
    summary:
      'used to retrieve the information of subscriptions to individual application package resource in MEO',
    description:
      'used to retrieve the information of subscriptions to individual application package resource in MEO package',
    successDescription: 'List of zero or more subscriptions',
  })
  .output(AppPkgSubscriptionLinkListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['app-pkgm'],
    summary: 'Subscribe to notifications about on-boarding an application package',
    description: 'Subscribe to notifications about on-boarding an application package',
    successStatus: 201,
    successDescription: 'Successful response for created subscription',
  })
  .input(AppPkgSubscriptionSchema)
  .output(AppPkgSubscriptionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscriptionId}',
    tags: ['app-pkgm'],
    summary:
      'Used to represent an individual subscription to notifications about application package changes.',
    description:
      'Used to represent an individual subscription to notifications about application package changes.',
    successDescription: 'Representation of the resource.',
  })
  .input(type({ subscriptionId: type('string') }))
  .output(AppPkgSubscriptionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{subscriptionId}',
    tags: ['app-pkgm'],
    summary:
      'Deletes the individual subscription to notifications about application package changes in MEO.',
    description:
      'Deletes the individual subscription to notifications about application package changes in MEO.',
    successStatus: 204,
  })
  .input(type({ subscriptionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
