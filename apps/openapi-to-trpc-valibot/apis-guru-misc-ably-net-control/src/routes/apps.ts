import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AppResponseSchema,
  KeyResponseSchema,
  NamespaceResponseSchema,
  QueueResponseSchema,
  RulePatchSchema,
  RulePostSchema,
  RuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsAppIdKeys: t.procedure
    .input(v.object({ app_id: v.string() }))
    .output(v.array(KeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeys: t.procedure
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
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdKeysKeyId: t.procedure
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
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeysKeyIdRevoke: t.procedure
    .input(v.object({ app_id: v.string(), key_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdNamespaces: t.procedure
    .input(v.object({ app_id: v.string() }))
    .output(v.array(NamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdNamespaces: t.procedure
    .input(
      v.object({
        app_id: v.string(),
        authenticated: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably Knowledge base</a> for more details.',
          ),
          v.metadata({ examples: [false] }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The namespace or channel name that the channel rule will apply to. For example, if you specify `namespace` the namespace will be set to `namespace` and will match with channels `namespace:*` and `namespace`.',
          ),
          v.metadata({ examples: ['namespace'] }),
        ),
        persistLast: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          ),
          v.metadata({ examples: [false] }),
        ),
        persisted: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          ),
          v.metadata({ examples: [false] }),
        ),
        pushEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
          ),
          v.metadata({ examples: [false] }),
        ),
        tlsOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(NamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdNamespacesNamespaceId: t.procedure
    .input(v.object({ app_id: v.string(), namespace_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdNamespacesNamespaceId: t.procedure
    .input(
      v.object({
        app_id: v.string(),
        namespace_id: v.string(),
        authenticated: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, clients will not be permitted to use (including to attach, publish, or subscribe) any channels within this namespace unless they are identified, that is, authenticated using a client ID. See the <a href="https://knowledge.ably.com/authenticated-and-identified-clients">Ably knowledge base/a> for more details.',
          ),
          v.metadata({ examples: [false] }),
        ),
        persistLast: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the last message published on a channel will be stored for 365 days. You can access the stored message only by using the channel rewind mechanism and attaching with rewind=1. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          ),
          v.metadata({ examples: [false] }),
        ),
        persisted: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, all messages on a channel will be stored for 24 hours. You can access stored messages via the History API. Please note that for each message stored, an additional message is deducted from your monthly allocation.',
          ),
          v.metadata({ examples: [false] }),
        ),
        pushEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, publishing messages with a push payload in the extras field is permitted and can trigger the delivery of a native push notification to registered devices for the channel.',
          ),
          v.metadata({ examples: [false] }),
        ),
        tlsOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, only clients that are connected using TLS will be permitted to subscribe to any channels within this namespace.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(NamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQueues: t.procedure
    .input(v.object({ app_id: v.string() }))
    .output(v.array(QueueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQueues: t.procedure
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
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQueuesQueueId: t.procedure
    .input(v.object({ app_id: v.string(), queue_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(v.object({ app_id: v.string() }))
    .output(v.array(RuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(v.object({ app_id: v.string(), body: RulePostSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesRuleId: t.procedure
    .input(v.object({ app_id: v.string(), rule_id: v.string() }))
    .output(RuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesRuleId: t.procedure
    .input(v.object({ app_id: v.string(), rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdRulesRuleId: t.procedure
    .input(v.object({ app_id: v.string(), rule_id: v.string(), body: RulePatchSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppsId: t.procedure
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
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsIdPkcs12: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
