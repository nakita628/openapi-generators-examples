import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getWellKnownMercure: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure',
      summary: 'Subscribe to updates',
      successDescription: 'Event stream opened.',
    })
    .input(
      v.object({
        topic: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'Last-Event-ID': v.optional(v.string()),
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
    .input(v.object({ topic: v.string() })),
  getWellKnownMercureSubscriptionsTopicSubscriber: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions/{topic}/{subscriber}',
      summary: 'Active subscription for the given topic and subscriber',
      successDescription: 'The list of active subscriptions',
    })
    .input(v.object({ topic: v.string(), subscriber: v.string() })),
}
