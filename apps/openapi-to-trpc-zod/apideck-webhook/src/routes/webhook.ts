import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: WebhookEventLogsFilterSchema.exactOptional(),
      }),
    )
    .output(GetWebhookEventLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWIdServiceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        serviceId: z.string(),
        e: z.string().exactOptional(),
        body: z.xor([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
      }),
    )
    .output(ResolveWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhooks: t.procedure
    .input(
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhooksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhookWebhooksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        delivery_url: DeliveryUrlSchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        events: z
          .array(WebhookEventTypeSchema)
          .meta({
            description:
              'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
            examples: [['vault.connection.created', 'vault.connection.updated']],
          })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(UpdateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdExecuteServiceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        serviceId: z.string(),
        body: z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookWebhooksIdXServiceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        serviceId: z.string(),
        l_id: z.string().exactOptional(),
        e: z.string().exactOptional(),
        body: z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
      }),
    )
    .output(ExecuteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
