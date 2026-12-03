import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  ApplicationPatchSchema,
  BulkExpungeContentsOutSchema,
  EmptyResponseSchema,
  EndpointHeadersOutSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointStatsSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  ListResponseApplicationOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageOutSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverOutSchema,
  StatusCodeClassSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1HealthPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headApiV1HealthPing: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headApiV1Health: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AuthAppPortalAccessAppId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        featureFlags: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['cool-new-feature'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The set of feature flags the created token will have access to.',
            examples: [[]],
          })
          .exactOptional(),
        application: ApplicationInSchema.nullable()
          .meta({
            description:
              'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(AppPortalAccessOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1App: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: OrderingSchema.nullable()
          .meta({ description: 'The sorting order of the returned items' })
          .exactOptional(),
      }),
    )
    .output(ListResponseApplicationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1App: t.procedure
    .input(
      z.object({
        get_if_exists: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['My first application'] }),
        throttleRate: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
          })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the application',
            examples: ['unique-app-identifier'],
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppId: t.procedure.output(ApplicationOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1AppAppId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['My first application'] }),
        throttleRate: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
          })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the application',
            examples: ['unique-app-identifier'],
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1AppAppId: t.procedure
    .input(ApplicationPatchSchema)
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpoint: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: OrderingSchema.nullable()
          .meta({ description: 'The sorting order of the returned items' })
          .exactOptional(),
      }),
    )
    .output(ListResponseEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpoint: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        description: z
          .string()
          .default('')
          .meta({ examples: ['An example endpoint name'] })
          .exactOptional(),
        throttleRate: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
          })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the endpoint',
            examples: ['unique-ep-identifier'],
          })
          .exactOptional(),
        url: z
          .url()
          .min(1)
          .max(65536)
          .meta({ examples: ['https://example.com/webhook/'] }),
        disabled: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        eventTypes: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['user.signup', 'user.deleted']] })
          .exactOptional(),
        channels: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(128)
              .meta({ examples: ['project_1337'] }),
          )
          .min(1)
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description: 'List of message channels this endpoint listens to (omit for all)',
            examples: [['project_123', 'group_2']],
          })
          .exactOptional(),
        secret: z
          .string()
          .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
          .nullable()
          .meta({
            description:
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .output(EndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        description: z
          .string()
          .default('')
          .meta({ examples: ['An example endpoint name'] })
          .exactOptional(),
        throttleRate: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
          })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the endpoint',
            examples: ['unique-ep-identifier'],
          })
          .exactOptional(),
        url: z
          .url()
          .min(1)
          .max(65536)
          .meta({ examples: ['https://example.com/webhook/'] }),
        disabled: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        eventTypes: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['user.signup', 'user.deleted']] })
          .exactOptional(),
        channels: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(128)
              .meta({ examples: ['project_1337'] }),
          )
          .min(1)
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description: 'List of message channels this endpoint listens to (omit for all)',
            examples: [['project_123', 'group_2']],
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        description: z.string().exactOptional(),
        throttleRate: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description:
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
          })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({ examples: ['unique-ep-identifier'] })
          .exactOptional(),
        url: z.url().exactOptional(),
        disabled: z.boolean().exactOptional(),
        eventTypes: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        channels: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(128)
              .meta({ examples: ['project_1337'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdSecret: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .output(EndpointSecretOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        key: z
          .string()
          .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
          .nullable()
          .default(null)
          .meta({
            description:
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
          })
          .exactOptional(),
        gracePeriodSeconds: z
          .uint32()
          .min(0)
          .max(604800)
          .nullable()
          .default(86400)
          .meta({
            description:
              'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
          })
          .exactOptional(),
      }),
    )
    .output(EndpointSecretOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdStats: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(EndpointStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSendExample: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        eventType: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    )
    .output(MessageOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdRecover: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(RecoverOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .output(EndpointHeadersOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        headers: z
          .record(z.string(), z.string())
          .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        headers: z
          .record(z.string(), z.string().nullable())
          .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventType: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['user.signup'],
          })
          .exactOptional(),
        order: OrderingSchema.nullable()
          .meta({ description: 'The sorting order of the returned items' })
          .exactOptional(),
        include_archived: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true` archived (deleted but not expunged) items are included in the response',
          })
          .exactOptional(),
        with_content: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true` the full item (including the schema) is included in the response',
          })
          .exactOptional(),
      }),
    )
    .output(ListResponseEventTypeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EventType: t.procedure
    .input(EventTypeInSchema)
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventTypeEventTypeName: t.procedure
    .input(
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    )
    .output(EventTypeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EventTypeEventTypeName: t.procedure
    .input(
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
        description: z.string().meta({ examples: ['A user has signed up'] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        deprecated: z.boolean().default(false).exactOptional(),
        schemas: z
          .record(z.string(), z.any())
          .nullable()
          .meta({
            description: 'The schema for the event type for a specific version as a JSON schema.',
            examples: [
              {
                '1': {
                  description: 'An invoice was paid by a user',
                  properties: {
                    invoiceId: { description: 'The invoice id', type: 'string' },
                    userId: { description: 'The user id', type: 'string' },
                  },
                  required: ['invoiceId', 'userId'],
                  title: 'Invoice Paid Event',
                  type: 'object',
                },
              },
            ],
          })
          .exactOptional(),
        featureFlag: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({ examples: ['cool-new-feature'] })
          .exactOptional(),
      }),
    )
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EventTypeEventTypeName: t.procedure
    .input(
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
        expunge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EventTypeEventTypeName: t.procedure
    .input(
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
        description: z.string().exactOptional(),
        archived: z.boolean().exactOptional(),
        deprecated: z.boolean().exactOptional(),
        schemas: z
          .record(z.string(), z.any())
          .nullable()
          .meta({
            examples: [
              {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            ],
          })
          .exactOptional(),
        featureFlag: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({ examples: ['cool-new-feature'] })
          .exactOptional(),
      }),
    )
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsg: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Filter response based on the event type' })
          .exactOptional(),
      }),
    )
    .output(ListResponseMessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsg: t.procedure
    .input(
      z.object({
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        eventId: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the message',
            examples: ['unique-msg-identifier'],
          })
          .exactOptional(),
        eventType: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
        payload: z.any().meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
        channels: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(128)
              .meta({ examples: ['project_1337'] }),
          )
          .min(1)
          .max(5)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description: 'List of free-form identifiers that endpoints can filter by',
            examples: [['project_123', 'group_2']],
          })
          .exactOptional(),
        payloadRetentionPeriod: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(5n).max(90n))
          .default(90n)
          .meta({ examples: [90] })
          .exactOptional(),
        application: ApplicationInSchema.nullable()
          .meta({
            description:
              'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(MessageOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
      }),
    )
    .output(MessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdContent: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgBulkExpunge: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        ids: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .min(1)
              .max(256)
              .meta({ examples: ['unique-msg-identifier'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .default([])
          .meta({ description: 'Message ID or UID to delete' })
          .exactOptional(),
      }),
    )
    .output(BulkExpungeContentsOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
    )
    .output(MessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpoint: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    )
    .output(ListResponseMessageEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdMsg: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        status: MessageStatusSchema.nullable()
          .meta({ description: 'Filter response based on the delivery status' })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Filter response based on the event type' })
          .exactOptional(),
      }),
    )
    .output(ListResponseEndpointMessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptEndpointEndpointId: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: MessageStatusSchema.nullable()
          .meta({ description: 'Filter response based on the delivery status' })
          .exactOptional(),
        status_code_class: StatusCodeClassSchema.nullable()
          .meta({ description: 'Filter response based on the HTTP status code' })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Filter response based on the event type' })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptMsgMsgId: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: MessageStatusSchema.nullable()
          .meta({ description: 'Filter response based on the delivery status' })
          .exactOptional(),
        status_code_class: StatusCodeClassSchema.nullable()
          .meta({ description: 'Filter response based on the HTTP status code' })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Filter the attempts based on the attempted endpoint',
            examples: ['unique-ep-identifier'],
          })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .boolean()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Filter response based on the event type' })
          .exactOptional(),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
