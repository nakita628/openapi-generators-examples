import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWellKnownMercure = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure',
    summary: 'Subscribe to updates',
    successDescription: 'Event stream opened.',
  })
  .input(
    type({
      topic: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'Last-Event-ID?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWellKnownMercure = os
  .route({
    method: 'POST',
    path: '/.well-known/mercure',
    summary: 'Publish an update',
    successDescription: 'The id of this update',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptions = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions',
    summary: 'Active subscriptions',
    successDescription: 'The list of active subscriptions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptionsTopic = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions/{topic}',
    summary: 'Active subscriptions for the given topic',
    successDescription: 'The list of active subscriptions',
  })
  .input(type({ topic: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptionsTopicSubscriber = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions/{topic}/{subscriber}',
    summary: 'Active subscription for the given topic and subscriber',
    successDescription: 'The list of active subscriptions',
  })
  .input(type({ topic: type('string'), subscriber: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
