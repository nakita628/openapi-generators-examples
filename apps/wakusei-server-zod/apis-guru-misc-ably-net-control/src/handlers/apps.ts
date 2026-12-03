import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppResponseSchema,
  KeyResponseSchema,
  NamespaceResponseSchema,
  QueueResponseSchema,
  RuleResponseSchema,
} from '../components'

export const getAppsAppIdKeys = os
  .route({
    method: 'GET',
    path: '/apps/{app_id}/keys',
    tags: ['keys'],
    summary: 'Lists app keys',
    description: 'Lists the API keys associated with the application ID.',
    successDescription: 'Key list',
  })
  .input(z.object({ app_id: z.string() }))
  .output(z.array(KeyResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdKeys = os
  .route({
    method: 'POST',
    path: '/apps/{app_id}/keys',
    tags: ['keys'],
    summary: 'Creates a key',
    description: 'Creates an API key for the application specified.',
    successStatus: 201,
    successDescription: 'Key created',
  })
  .input(
    z.object({
      app_id: z.string(),
      capabilities: z
        .array(
          z.enum([
            'publish',
            'subscribe',
            'history',
            'presence',
            'channel-metadata',
            'push-admin',
            'push-subscribe',
            'statistics',
          ]),
        )
        .meta({
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        }),
      channels: z
        .string()
        .meta({ description: 'Specify the channels and queues that this key can be used with.' }),
      name: z
        .string()
        .meta({
          description: 'The name for your API key. This is a friendly name for your reference.',
        }),
    }),
  )
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsAppIdKeysKeyId = os
  .route({
    method: 'PATCH',
    path: '/apps/{app_id}/keys/{key_id}',
    tags: ['keys'],
    summary: 'Updates a key',
    description:
      'Update the API key with the specified key ID, for the application with the specified application ID.',
    successDescription: 'Key updated',
  })
  .input(
    z.object({
      app_id: z.string(),
      key_id: z.string(),
      capabilities: z
        .array(
          z.enum([
            'publish',
            'subscribe',
            'history',
            'presence',
            'channel-metadata',
            'push-admin',
            'push-subscribe',
            'statistics',
          ]),
        )
        .meta({
          description:
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
        })
        .exactOptional(),
      channels: z
        .string()
        .meta({ description: 'Specify the channels and queues that this key can be used with.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name for your API key. This is a friendly name for your reference.',
        })
        .exactOptional(),
    }),
  )
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdKeysKeyIdRevoke = os
  .route({
    method: 'POST',
    path: '/apps/{app_id}/keys/{key_id}/revoke',
    tags: ['keys'],
    summary: 'Revokes a key',
    description:
      'Revokes the API key with the specified ID, with the Application ID. This deletes the key.',
    successDescription: 'Key revoked',
  })
  .input(z.object({ app_id: z.string(), key_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppIdNamespaces = os
  .route({
    method: 'GET',
    path: '/apps/{app_id}/namespaces',
    tags: ['namespaces'],
    summary: 'Lists namespaces',
    description: 'List the namespaces for the specified application ID.',
    successDescription: 'Namespace list',
  })
  .input(z.object({ app_id: z.string() }))
  .output(z.array(NamespaceResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdNamespaces = os
  .route({
    method: 'POST',
    path: '/apps/{app_id}/namespaces',
    tags: ['namespaces'],
    summary: 'Creates a namespace',
    description: 'Creates a namespace for the specified application ID.',
    successStatus: 201,
    successDescription: 'Namespace created',
  })
  .input(
    z.object({
      app_id: z.string(),
      authenticated: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
          examples: [false],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
          examples: ['namespace'],
        }),
      persistLast: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          examples: [false],
        })
        .exactOptional(),
      persisted: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          examples: [false],
        })
        .exactOptional(),
      pushEnabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
          examples: [false],
        })
        .exactOptional(),
      tlsOnly: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(NamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppIdNamespacesNamespaceId = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_id}/namespaces/{namespace_id}',
    tags: ['namespaces'],
    summary: 'Deletes a namespace',
    description: 'Deletes the namespace with the specified ID, for the specified application ID.',
    successStatus: 204,
    successDescription: 'Namespace deleted',
  })
  .input(z.object({ app_id: z.string(), namespace_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsAppIdNamespacesNamespaceId = os
  .route({
    method: 'PATCH',
    path: '/apps/{app_id}/namespaces/{namespace_id}',
    tags: ['namespaces'],
    summary: 'Updates a namespace',
    description:
      'Updates the namespace with the specified ID, for the application with the specified application ID.',
    successDescription: 'Namespace updated',
  })
  .input(
    z.object({
      app_id: z.string(),
      namespace_id: z.string(),
      authenticated: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
          examples: [false],
        })
        .exactOptional(),
      persistLast: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          examples: [false],
        })
        .exactOptional(),
      persisted: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          examples: [false],
        })
        .exactOptional(),
      pushEnabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
          examples: [false],
        })
        .exactOptional(),
      tlsOnly: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(NamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppIdQueues = os
  .route({
    method: 'GET',
    path: '/apps/{app_id}/queues',
    tags: ['queues'],
    summary: 'Lists queues',
    description: 'Lists the queues associated with the specified application ID.',
    successDescription: 'Queue list',
  })
  .input(z.object({ app_id: z.string() }))
  .output(z.array(QueueResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdQueues = os
  .route({
    method: 'POST',
    path: '/apps/{app_id}/queues',
    tags: ['queues'],
    summary: 'Creates a queue',
    description:
      'Creates a queue for the application specified by application ID. The properties for the queue to be created are specified in the request body.',
    successStatus: 201,
    successDescription: 'Queue created',
  })
  .input(
    z.object({
      app_id: z.string(),
      maxLength: z
        .int()
        .meta({ description: 'Message limit in number of messages.', examples: [10000] }),
      name: z
        .string()
        .meta({ description: 'A friendly name for your queue.', examples: ['My queue'] }),
      region: z
        .string()
        .meta({
          description:
            'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
          examples: ['us-east-1-a'],
        }),
      ttl: z.int().meta({ description: 'TTL in minutes.', examples: [60] }),
    }),
  )
  .output(QueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppIdQueuesQueueId = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_id}/queues/{queue_id}',
    tags: ['queues'],
    summary: 'Deletes a queue',
    description:
      'Delete the queue with the specified queue name, from the application with the specified application ID.',
    successStatus: 204,
    successDescription: 'Queue deleted',
  })
  .input(z.object({ app_id: z.string(), queue_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppIdRules = os
  .route({
    method: 'GET',
    path: '/apps/{app_id}/rules',
    tags: ['rules'],
    summary: 'Lists Reactor rules',
    description: 'Lists the rules for the application specified by the application ID.',
    successDescription: 'Reactor rule list',
  })
  .input(z.object({ app_id: z.string() }))
  .output(z.array(RuleResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsAppIdRules = os
  .route({
    method: 'POST',
    path: '/apps/{app_id}/rules',
    tags: ['rules'],
    summary: 'Creates a Reactor rule',
    description: 'Creates a rule for the application with the specified application ID.',
    successStatus: 201,
    successDescription: 'Reactor rule created',
  })
  .input(z.object({ app_id: z.string() }))
  .output(RuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppIdRulesRuleId = os
  .route({
    method: 'GET',
    path: '/apps/{app_id}/rules/{rule_id}',
    tags: ['rules'],
    summary: 'Gets a reactor rule by rule ID',
    description:
      'Returns the rule specified by the rule ID, for the application specified by application ID.',
    successDescription: 'Reactor rule',
  })
  .input(z.object({ app_id: z.string(), rule_id: z.string() }))
  .output(RuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsAppIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/apps/{app_id}/rules/{rule_id}',
    tags: ['rules'],
    summary: 'Deletes a Reactor rule',
    successStatus: 204,
    successDescription: 'Reactor rule deleted',
  })
  .input(z.object({ app_id: z.string(), rule_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsAppIdRulesRuleId = os
  .route({
    method: 'PATCH',
    path: '/apps/{app_id}/rules/{rule_id}',
    tags: ['rules'],
    summary: 'Updates a Reactor rule',
    successDescription: 'Reactor rule updated',
  })
  .input(z.object({ app_id: z.string(), rule_id: z.string() }))
  .output(RuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsId = os
  .route({
    method: 'DELETE',
    path: '/apps/{id}',
    tags: ['apps'],
    summary: 'Deletes an app',
    description: 'Deletes the application with the specified application ID.',
    successStatus: 204,
    successDescription: 'App deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsId = os
  .route({
    method: 'PATCH',
    path: '/apps/{id}',
    tags: ['apps'],
    summary: 'Updates an app',
    description: 'Updates the application with the specified application ID.',
    successDescription: 'App updated',
  })
  .input(
    z.object({
      id: z.string(),
      apnsCertificate: z
        .string()
        .nullable()
        .meta({ description: 'The Apple Push Notification service certificate.' })
        .exactOptional(),
      apnsPrivateKey: z
        .string()
        .nullable()
        .meta({ description: 'The Apple Push Notification service private key.' })
        .exactOptional(),
      apnsUseSandboxEndpoint: z
        .boolean()
        .nullable()
        .meta({ description: 'The Apple Push Notification service sandbox endpoint.' })
        .exactOptional(),
      fcmKey: z
        .string()
        .nullable()
        .meta({ description: 'The Firebase Cloud Messaging key.', examples: [false] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of the application for your reference only.',
          examples: ['My App'],
        })
        .exactOptional(),
      status: z
        .enum(['enabled', 'disabled'])
        .meta({
          description:
            'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
          examples: ['enabled'],
        })
        .exactOptional(),
      tlsOnly: z
        .boolean()
        .nullable()
        .meta({ description: 'Enforce TLS for all connections.', examples: [true] })
        .exactOptional(),
    }),
  )
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsIdPkcs12 = os
  .route({
    method: 'POST',
    path: '/apps/{id}/pkcs12',
    tags: ['apps'],
    summary: "Updates app's APNs info from a `.p12` file",
    description: "Updates the application's Apple Push Notification service (APNs) information.",
    successDescription: 'App updated',
  })
  .input(z.object({ id: z.string() }))
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
