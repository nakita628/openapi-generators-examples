import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getWellKnownMercure: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure',
      summary: 'Subscribe to updates',
      successDescription: 'Event stream opened.',
    })
    .input(
      z.object({
        topic: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'Last-Event-ID': z.string().exactOptional(),
      }),
    ),
  postWellKnownMercure: oc.route({
    method: 'POST',
    path: '/.well-known/mercure',
    summary: 'Publish an update',
    successDescription: 'The id of this update',
  }),
  getWellKnownMercureSubscriptions: oc.route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions',
    summary: 'Active subscriptions',
    successDescription: 'The list of active subscriptions',
  }),
  getWellKnownMercureSubscriptionsTopic: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions/{topic}',
      summary: 'Active subscriptions for the given topic',
      successDescription: 'The list of active subscriptions',
    })
    .input(z.object({ topic: z.string() })),
  getWellKnownMercureSubscriptionsTopicSubscriber: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions/{topic}/{subscriber}',
      summary: 'Active subscription for the given topic and subscriber',
      successDescription: 'The list of active subscriptions',
    })
    .input(z.object({ topic: z.string(), subscriber: z.string() })),
}
