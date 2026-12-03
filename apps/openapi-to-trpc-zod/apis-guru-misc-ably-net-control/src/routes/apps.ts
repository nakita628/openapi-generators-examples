import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ app_id: z.string() }))
    .output(z.array(KeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdKeysKeyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdKeysKeyIdRevoke: t.procedure
    .input(z.object({ app_id: z.string(), key_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdNamespaces: t.procedure
    .input(z.object({ app_id: z.string() }))
    .output(z.array(NamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdNamespaces: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdNamespacesNamespaceId: t.procedure
    .input(z.object({ app_id: z.string(), namespace_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdNamespacesNamespaceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdQueues: t.procedure
    .input(z.object({ app_id: z.string() }))
    .output(z.array(QueueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdQueues: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdQueuesQueueId: t.procedure
    .input(z.object({ app_id: z.string(), queue_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRules: t.procedure
    .input(z.object({ app_id: z.string() }))
    .output(z.array(RuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdRules: t.procedure
    .input(z.object({ app_id: z.string(), body: RulePostSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdRulesRuleId: t.procedure
    .input(z.object({ app_id: z.string(), rule_id: z.string() }))
    .output(RuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdRulesRuleId: t.procedure
    .input(z.object({ app_id: z.string(), rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdRulesRuleId: t.procedure
    .input(z.object({ app_id: z.string(), rule_id: z.string(), body: RulePatchSchema }))
    .output(RuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsIdPkcs12: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
