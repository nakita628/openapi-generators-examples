import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  DeliveryUrlSchema,
  DescriptionSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ExecuteWebhookResponseSchema,
  GetWebhookEventLogsResponseSchema,
  GetWebhookResponseSchema,
  GetWebhooksResponseSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  ResolveWebhookResponseSchema,
  StatusSchema,
  UpdateWebhookResponseSchema,
  WebhookEventLogsFilterSchema,
  WebhookEventTypeSchema,
} from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhookLogs: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(WebhookEventLogsFilterSchema),
      }),
    )
    .output(GetWebhookEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWIdServiceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        serviceId: v.string(),
        e: v.optional(v.string()),
        body: v.union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
      }),
    )
    .output(ResolveWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooks: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
      }),
    )
    .output(GetWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhooksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhookWebhooksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        delivery_url: v.optional(DeliveryUrlSchema),
        description: v.optional(DescriptionSchema),
        events: v.optional(
          v.pipe(
            v.array(WebhookEventTypeSchema),
            v.description(
              'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
            ),
            v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
          ),
        ),
        status: v.optional(StatusSchema),
      }),
    )
    .output(UpdateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdExecuteServiceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        serviceId: v.string(),
        body: v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdXServiceId: t.procedure
    .input(
      v.object({
        id: v.string(),
        serviceId: v.string(),
        l_id: v.optional(v.string()),
        e: v.optional(v.string()),
        body: v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
