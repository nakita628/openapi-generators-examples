import { type } from 'arktype'

export const SubscriptionSchema = type({
  id: 'string',
  type: 'string',
  match: 'string',
  match_type: 'string',
  subscriber: 'string',
  active: 'boolean',
  'payload?': type({}),
  'last_event_id?': 'string',
})

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const SubscriptionsSchema = type({
  id: 'string',
  type: 'string',
  last_event_id: 'string',
  subscriptions: type(SubscriptionSchema).array(),
})

export type SubscriptionsSchema = typeof SubscriptionsSchema.infer

export const ProtectedResourceMetadataSchema = type({
  resource: 'string.url',
  'bearer_methods_supported?': 'string[]',
  'authorization_servers?': 'string[]',
  'authorization_details_types_supported?': 'string[]',
  'mercure_cookie?': 'string',
  'mercure_subscriptions?': 'boolean',
})

export type ProtectedResourceMetadataSchema = typeof ProtectedResourceMetadataSchema.infer
