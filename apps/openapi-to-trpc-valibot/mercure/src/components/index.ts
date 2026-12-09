import * as v from 'valibot'

export const SubscriptionSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['subscription'] })),
  match: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/:selector'] })),
  match_type: v.pipe(v.string(), v.metadata({ examples: ['urlpattern'] })),
  subscriber: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  ),
  active: v.boolean(),
  payload: v.optional(v.object({})),
  last_event_id: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })),
  ),
})

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['subscriptions'] })),
  last_event_id: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  ),
  subscriptions: v.array(SubscriptionSchema),
})

export type SubscriptionsSchema = v.InferOutput<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = v.object({
  resource: v.pipe(
    v.pipe(v.string(), v.url()),
    v.metadata({ examples: ['https://example.com/.well-known/mercure'] }),
  ),
  bearer_methods_supported: v.optional(
    v.pipe(v.array(v.string()), v.metadata({ examples: [['header']] })),
  ),
  authorization_servers: v.optional(v.array(v.string())),
  authorization_details_types_supported: v.optional(
    v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['https://mercure.rocks/authorization-detail']] }),
    ),
  ),
  mercure_cookie: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['__Secure-mercure_access_token'] })),
  ),
  mercure_subscriptions: v.optional(v.boolean()),
})

export type ProtectedResourceMetadataSchema = v.InferOutput<typeof ProtectedResourceMetadataSchema>
