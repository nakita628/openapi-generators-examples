import { type } from 'arktype'

export const SubscriptionSchema = type({
  '@context?': 'string',
  active: 'boolean',
  id: 'string',
  'lastEventID?': 'string',
  'payload?': type({}),
  subscriber: 'string',
  topic: 'string',
  type: 'string',
})

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  '@context': 'string',
  id: 'string',
  lastEventID: 'string',
  subscriptions: type(SubscriptionSchema).array(),
  type: 'string',
})

export type SubscriptionsSchema = typeof SubscriptionsSchema.infer
