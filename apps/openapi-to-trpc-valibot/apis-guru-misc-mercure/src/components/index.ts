import * as v from 'valibot'

export const SubscriptionSchema = v.object({
  '@context': v.optional(v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] }))),
  active: v.boolean(),
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  lastEventID: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })),
  ),
  payload: v.optional(v.object({})),
  subscriber: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  ),
  topic: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/{selector}'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['Subscription'] })),
})

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionsSchema = v.object({
  '@context': v.pipe(v.string(), v.metadata({ examples: ['https://mercure.rocks/'] })),
  id: v.pipe(v.string(), v.metadata({ examples: ['/.well-known/mercure/subscriptions'] })),
  lastEventID: v.pipe(
    v.string(),
    v.metadata({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  ),
  subscriptions: v.array(SubscriptionSchema),
  type: v.pipe(v.string(), v.metadata({ examples: ['Subscriptions'] })),
})

export type SubscriptionsSchema = v.InferOutput<typeof SubscriptionsSchema>
