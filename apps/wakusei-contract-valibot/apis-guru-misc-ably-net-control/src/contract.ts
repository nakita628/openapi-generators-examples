import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AppResponseSchema,
  KeyResponseSchema,
  MeSchema,
  NamespaceResponseSchema,
  QueueResponseSchema,
  RuleResponseSchema,
} from './components'

export const contract = {
  getAccountsAccountIdApps: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/apps',
      tags: ['apps'],
      summary: 'Lists apps',
      description: 'List all applications for the specified account ID.',
      successDescription: 'List of apps for the specified account are returned',
    })
    .input(v.object({ account_id: v.string() }))
    .output(v.array(AppResponseSchema)),
  postAccountsAccountIdApps: oc
    .route({
      method: 'POST',
      path: '/accounts/{account_id}/apps',
      tags: ['apps'],
      summary: 'Creates an app',
      description: 'Creates an application with the specified properties.',
      successStatus: 201,
      successDescription: 'App created',
    })
    .input(
      v.object({
        account_id: v.string(),
        apnsCertificate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service certificate.'),
          ),
        ),
        apnsPrivateKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service private key.'),
          ),
        ),
        apnsUseSandboxEndpoint: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The Apple Push Notification service sandbox endpoint.'),
          ),
        ),
        fcmKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Firebase Cloud Messaging key.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the application for your reference only.'),
          v.metadata({ examples: ['My App'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
            ),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
        tlsOnly: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enforce TLS for all connections.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AppResponseSchema),
  getAppsAppIdKeys: oc
    .route({
      method: 'GET',
      path: '/apps/{app_id}/keys',
      tags: ['keys'],
      summary: 'Lists app keys',
      description: 'Lists the API keys associated with the application ID.',
      successDescription: 'Key list',
    })
    .input(v.object({ app_id: v.string() }))
    .output(v.array(KeyResponseSchema)),
  postAppsAppIdKeys: oc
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
      v.object({
        app_id: v.string(),
        capabilities: v.pipe(
          v.array(
            v.picklist([
              'publish',
              'subscribe',
              'history',
              'presence',
              'channel-metadata',
              'push-admin',
              'push-subscribe',
              'statistics',
            ]),
          ),
          v.description(
            'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
          ),
        ),
        channels: v.pipe(
          v.string(),
          v.description('Specify the channels and queues that this key can be used with.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name for your API key. This is a friendly name for your reference.'),
        ),
      }),
    )
    .output(KeyResponseSchema),
  patchAppsAppIdKeysKeyId: oc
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
      v.object({
        app_id: v.string(),
        key_id: v.string(),
        capabilities: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'publish',
                'subscribe',
                'history',
                'presence',
                'channel-metadata',
                'push-admin',
                'push-subscribe',
                'statistics',
              ]),
            ),
            v.description(
              'The capabilities that this key has. More information on capabilities can be found in the <a href="https://ably.com/documentation/core-features/authentication#capabilities-explained">Ably documentation</a>.',
            ),
          ),
        ),
        channels: v.optional(
          v.pipe(
            v.string(),
            v.description('Specify the channels and queues that this key can be used with.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name for your API key. This is a friendly name for your reference.'),
          ),
        ),
      }),
    )
    .output(KeyResponseSchema),
  postAppsAppIdKeysKeyIdRevoke: oc
    .route({
      method: 'POST',
      path: '/apps/{app_id}/keys/{key_id}/revoke',
      tags: ['keys'],
      summary: 'Revokes a key',
      description:
        'Revokes the API key with the specified ID, with the Application ID. This deletes the key.',
      successDescription: 'Key revoked',
    })
    .input(v.object({ app_id: v.string(), key_id: v.string() })),
  getAppsAppIdNamespaces: oc
    .route({
      method: 'GET',
      path: '/apps/{app_id}/namespaces',
      tags: ['namespaces'],
      summary: 'Lists namespaces',
      description: 'List the namespaces for the specified application ID.',
      successDescription: 'Namespace list',
    })
    .input(v.object({ app_id: v.string() }))
    .output(v.array(NamespaceResponseSchema)),
  postAppsAppIdNamespaces: oc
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
      v.object({
        app_id: v.string(),
        authenticated: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
          ),
          v.metadata({ examples: ['namespace'] }),
        ),
        persistLast: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        persisted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        pushEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        tlsOnly: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(NamespaceResponseSchema),
  deleteAppsAppIdNamespacesNamespaceId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{app_id}/namespaces/{namespace_id}',
      tags: ['namespaces'],
      summary: 'Deletes a namespace',
      description: 'Deletes the namespace with the specified ID, for the specified application ID.',
      successStatus: 204,
      successDescription: 'Namespace deleted',
    })
    .input(v.object({ app_id: v.string(), namespace_id: v.string() })),
  patchAppsAppIdNamespacesNamespaceId: oc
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
      v.object({
        app_id: v.string(),
        namespace_id: v.string(),
        authenticated: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        persistLast: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        persisted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        pushEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        tlsOnly: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(NamespaceResponseSchema),
  getAppsAppIdQueues: oc
    .route({
      method: 'GET',
      path: '/apps/{app_id}/queues',
      tags: ['queues'],
      summary: 'Lists queues',
      description: 'Lists the queues associated with the specified application ID.',
      successDescription: 'Queue list',
    })
    .input(v.object({ app_id: v.string() }))
    .output(v.array(QueueResponseSchema)),
  postAppsAppIdQueues: oc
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
      v.object({
        app_id: v.string(),
        maxLength: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Message limit in number of messages.'),
          v.metadata({ examples: [10000] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('A friendly name for your queue.'),
          v.metadata({ examples: ['My queue'] }),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            'The data center region. US East (Virginia) or EU West (Ireland). Values are `us-east-1-a` or `eu-west-1-a`.',
          ),
          v.metadata({ examples: ['us-east-1-a'] }),
        ),
        ttl: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('TTL in minutes.'),
          v.metadata({ examples: [60] }),
        ),
      }),
    )
    .output(QueueResponseSchema),
  deleteAppsAppIdQueuesQueueId: oc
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
    .input(v.object({ app_id: v.string(), queue_id: v.string() })),
  getAppsAppIdRules: oc
    .route({
      method: 'GET',
      path: '/apps/{app_id}/rules',
      tags: ['rules'],
      summary: 'Lists Reactor rules',
      description: 'Lists the rules for the application specified by the application ID.',
      successDescription: 'Reactor rule list',
    })
    .input(v.object({ app_id: v.string() }))
    .output(v.array(RuleResponseSchema)),
  postAppsAppIdRules: oc
    .route({
      method: 'POST',
      path: '/apps/{app_id}/rules',
      tags: ['rules'],
      summary: 'Creates a Reactor rule',
      description: 'Creates a rule for the application with the specified application ID.',
      successStatus: 201,
      successDescription: 'Reactor rule created',
    })
    .input(v.object({ app_id: v.string() }))
    .output(RuleResponseSchema),
  getAppsAppIdRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/apps/{app_id}/rules/{rule_id}',
      tags: ['rules'],
      summary: 'Gets a reactor rule by rule ID',
      description:
        'Returns the rule specified by the rule ID, for the application specified by application ID.',
      successDescription: 'Reactor rule',
    })
    .input(v.object({ app_id: v.string(), rule_id: v.string() }))
    .output(RuleResponseSchema),
  deleteAppsAppIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{app_id}/rules/{rule_id}',
      tags: ['rules'],
      summary: 'Deletes a Reactor rule',
      successStatus: 204,
      successDescription: 'Reactor rule deleted',
    })
    .input(v.object({ app_id: v.string(), rule_id: v.string() })),
  patchAppsAppIdRulesRuleId: oc
    .route({
      method: 'PATCH',
      path: '/apps/{app_id}/rules/{rule_id}',
      tags: ['rules'],
      summary: 'Updates a Reactor rule',
      successDescription: 'Reactor rule updated',
    })
    .input(v.object({ app_id: v.string(), rule_id: v.string() }))
    .output(RuleResponseSchema),
  deleteAppsId: oc
    .route({
      method: 'DELETE',
      path: '/apps/{id}',
      tags: ['apps'],
      summary: 'Deletes an app',
      description: 'Deletes the application with the specified application ID.',
      successStatus: 204,
      successDescription: 'App deleted',
    })
    .input(v.object({ id: v.string() })),
  patchAppsId: oc
    .route({
      method: 'PATCH',
      path: '/apps/{id}',
      tags: ['apps'],
      summary: 'Updates an app',
      description: 'Updates the application with the specified application ID.',
      successDescription: 'App updated',
    })
    .input(
      v.object({
        id: v.string(),
        apnsCertificate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service certificate.'),
          ),
        ),
        apnsPrivateKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service private key.'),
          ),
        ),
        apnsUseSandboxEndpoint: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The Apple Push Notification service sandbox endpoint.'),
          ),
        ),
        fcmKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Firebase Cloud Messaging key.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the application for your reference only.'),
            v.metadata({ examples: ['My App'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
            ),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
        tlsOnly: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enforce TLS for all connections.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AppResponseSchema),
  postAppsIdPkcs12: oc
    .route({
      method: 'POST',
      path: '/apps/{id}/pkcs12',
      tags: ['apps'],
      summary: "Updates app's APNs info from a `.p12` file",
      description: "Updates the application's Apple Push Notification service (APNs) information.",
      successDescription: 'App updated',
    })
    .input(v.object({ id: v.string() }))
    .output(AppResponseSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['tokens'],
      summary: 'Get token details',
      successDescription: 'Token details',
    })
    .output(MeSchema),
}
