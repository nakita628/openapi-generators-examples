import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  BackgroundTaskOutSchema,
  DashboardAccessOutSchema,
  EndpointHeadersOutSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointStatsSchema,
  EndpointTransformationOutSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  IntegrationKeyOutSchema,
  IntegrationOutSchema,
  ListResponseApplicationOutSchema,
  ListResponseBackgroundTaskOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseIntegrationOutSchema,
  ListResponseMessageAttemptEndpointOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageOutSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverOutSchema,
  ReplayOutSchema,
  StatusCodeClassSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1App: t.procedure
    .input(
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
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
        metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
        name: z.string().meta({ examples: ['My first application'] }),
        rateLimit: z
          .int()
          .positive()
          .nullable()
          .meta({ examples: [1000] })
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
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(ApplicationOutSchema)
    .query(() => {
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
        name: z.string().meta({ examples: ['My first application'] }),
        rateLimit: z
          .int()
          .positive()
          .nullable()
          .meta({ examples: [1000] })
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
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptEndpointEndpointId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        status: MessageStatusSchema.nullable().exactOptional(),
        status_code_class: StatusCodeClassSchema.nullable().exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .nullable()
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptMsgMsgId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        status: MessageStatusSchema.nullable().exactOptional(),
        status_code_class: StatusCodeClassSchema.nullable().exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .nullable()
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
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
        description: z
          .string()
          .default('')
          .meta({ examples: ['An example endpoint name'] })
          .exactOptional(),
        disabled: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        filterTypes: z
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
        metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
        rateLimit: z
          .int()
          .min(1)
          .max(65535)
          .nullable()
          .meta({ examples: [1000] })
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
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the endpoint',
            examples: ['unique-endpoint-identifier'],
          })
          .exactOptional(),
        url: z
          .url()
          .min(1)
          .max(65536)
          .meta({ examples: ['https://example.com/webhook/'] }),
        version: z
          .int()
          .positive()
          .meta({ examples: [1] }),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(EndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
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
        description: z
          .string()
          .default('')
          .meta({ examples: ['An example endpoint name'] })
          .exactOptional(),
        disabled: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        filterTypes: z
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
        metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
        rateLimit: z
          .int()
          .min(1)
          .max(65535)
          .nullable()
          .meta({ examples: [1000] })
          .exactOptional(),
        uid: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the endpoint',
            examples: ['unique-endpoint-identifier'],
          })
          .exactOptional(),
        url: z
          .url()
          .min(1)
          .max(65536)
          .meta({ examples: ['https://example.com/webhook/'] }),
        version: z
          .int()
          .positive()
          .meta({ examples: [1] }),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        headers: z
          .record(z.string(), z.string())
          .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdMsg: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: MessageStatusSchema.nullable().exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseEndpointMessageOutSchema)
    .query(() => {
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(RecoverOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdReplayMissing: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ReplayOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdSecret: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(EndpointSecretOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        key: z
          .string()
          .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
          .nullable()
          .meta({
            description:
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdStats: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(EndpointStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdTransformation: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(EndpointTransformationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointIdTransformation: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        code: z.string().min(10).max(51200).nullable().exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegration: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().default(50).exactOptional(),
      }),
    )
    .output(ListResponseIntegrationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdIntegration: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        name: z.string().meta({ examples: ['Example Integration'] }),
      }),
    )
    .output(IntegrationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(IntegrationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        name: z.string().meta({ examples: ['Example Integration'] }),
      }),
    )
    .output(IntegrationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegrationIntegIdKey: t.procedure
    .input(
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(IntegrationKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdIntegrationIntegIdKeyRotate: t.procedure
    .input(
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(IntegrationKeyOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsg: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .nullable()
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseMessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsg: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        with_content: z.boolean().default(true).exactOptional(),
        application: ApplicationInSchema.nullable().exactOptional(),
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
        eventId: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Optional unique identifier for the message',
            examples: ['evt_pNZKtWg8Azow'],
          })
          .exactOptional(),
        eventType: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
        payload: z
          .object({})
          .meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
        payloadRetentionPeriod: z
          .int()
          .min(5)
          .max(90)
          .default(90)
          .meta({ description: 'The retention period for the payload (in days).', examples: [90] })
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
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(MessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttempt: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .nullable()
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: MessageStatusSchema.nullable().exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: t.procedure
    .input(
      z.object({
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(MessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: t.procedure
    .input(
      z.object({
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdContent: t.procedure
    .input(
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpoint: t.procedure
    .input(
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
      }),
    )
    .output(ListResponseMessageEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttempt: t.procedure
    .input(
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        event_types: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['user.signup'] }),
          )
          .nullable()
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: MessageStatusSchema.nullable().exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ListResponseMessageAttemptEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: t.procedure
    .input(
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .mutation(() => {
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
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        featureFlags: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9\-_.]+$/)
              .max(256)
              .meta({ examples: ['cool-new-feature'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .default([])
          .meta({ examples: [[]] })
          .exactOptional(),
      }),
    )
    .output(AppPortalAccessOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthAppAppIdExpireAll: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        expiry: z
          .int()
          .min(0)
          .max(259200)
          .nullable()
          .meta({ description: 'How many seconds until the old key is expired.', examples: [60] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthDashboardAccessAppId: t.procedure
    .input(
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    )
    .output(DashboardAccessOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BackgroundTask: t.procedure
    .input(
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
      }),
    )
    .output(ListResponseBackgroundTaskOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BackgroundTaskTaskId: t.procedure
    .input(
      z.object({ task_id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }) }),
    )
    .output(BackgroundTaskOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventType: t.procedure
    .input(
      z.object({
        iterator: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({ examples: ['user.signup'] })
          .exactOptional(),
        limit: z.int().max(250).default(50).exactOptional(),
        with_content: z.boolean().default(false).exactOptional(),
        include_archived: z.boolean().default(false).exactOptional(),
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
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        description: z.string().meta({ examples: ['A user has signed up'] }),
        featureFlag: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({ examples: ['cool-new-feature'] })
          .exactOptional(),
        schemas: z
          .record(
            z.string(),
            z
              .object({})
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
              }),
          )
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
        expunge: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
