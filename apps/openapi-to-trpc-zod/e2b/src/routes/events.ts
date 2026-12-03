import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SandboxEventSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliveryStatsSchema,
  WebhookDetailSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsSandboxesSandboxID: t.procedure
    .input(
      z.object({
        sandboxID: z.string(),
        offset: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(1).max(100).default(10).exactOptional(),
        orderAsc: z.boolean().default(false).exactOptional(),
        types: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(SandboxEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSandboxes: t.procedure
    .input(
      z.object({
        offset: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(1).max(100).default(10).exactOptional(),
        orderAsc: z.boolean().default(false).exactOptional(),
        types: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(SandboxEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooks: t.procedure.output(z.array(WebhookDetailSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsWebhooks: t.procedure
    .input(WebhookCreateSchema)
    .output(WebhookCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookID: t.procedure
    .input(z.object({ webhookID: z.uuid() }))
    .output(WebhookDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsWebhooksWebhookID: t.procedure
    .input(z.object({ webhookID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsWebhooksWebhookID: t.procedure
    .input(
      z.object({
        webhookID: z.uuid(),
        enabled: z.boolean().exactOptional(),
        name: z.string().meta({ description: 'Webhook user friendly name' }).exactOptional(),
        url: z.url().exactOptional(),
        events: z.array(z.string()).exactOptional(),
        signatureSecret: z
          .string()
          .meta({ description: 'Secret used to sign the webhook payloads' })
          .exactOptional(),
      }),
    )
    .output(WebhookDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDDeliveries: t.procedure
    .input(
      z.object({
        webhookID: z.uuid(),
        cursor: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(25).exactOptional(),
        orderAsc: z.boolean().default(false).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        deliveryStatus: z.array(z.enum(['success', 'failed'])).exactOptional(),
        eventType: z.array(z.string()).exactOptional(),
      }),
    )
    .output(WebhookDeliveriesListPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDStats: t.procedure
    .input(
      z.object({
        webhookID: z.uuid(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(WebhookDeliveryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
