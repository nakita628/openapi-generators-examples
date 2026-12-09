import * as z from 'zod'

export const SubscriptionSchema = z.object({
  id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
  type: z.string().meta({ examples: ['subscription'] }),
  match: z.string().meta({ examples: ['https://example.com/:selector'] }),
  match_type: z.string().meta({ examples: ['urlpattern'] }),
  subscriber: z.string().meta({ examples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'] }),
  active: z.boolean(),
  payload: z.object({}).exactOptional(),
  last_event_id: z
    .string()
    .meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] })
    .exactOptional(),
})

export type SubscriptionSchema = z.infer<typeof SubscriptionSchema>

export const SubscriptionsSchema = z.object({
  id: z.string().meta({ examples: ['/.well-known/mercure/subscriptions'] }),
  type: z.string().meta({ examples: ['subscriptions'] }),
  last_event_id: z.string().meta({ examples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'] }),
  subscriptions: z.array(SubscriptionSchema),
})

export type SubscriptionsSchema = z.infer<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = z.object({
  resource: z.url().meta({ examples: ['https://example.com/.well-known/mercure'] }),
  bearer_methods_supported: z
    .array(z.string())
    .meta({ examples: [['header']] })
    .exactOptional(),
  authorization_servers: z.array(z.string()).exactOptional(),
  authorization_details_types_supported: z
    .array(z.string())
    .meta({ examples: [['https://mercure.rocks/authorization-detail']] })
    .exactOptional(),
  mercure_cookie: z
    .string()
    .meta({ examples: ['__Secure-mercure_access_token'] })
    .exactOptional(),
  mercure_subscriptions: z.boolean().exactOptional(),
})

export type ProtectedResourceMetadataSchema = z.infer<typeof ProtectedResourceMetadataSchema>
