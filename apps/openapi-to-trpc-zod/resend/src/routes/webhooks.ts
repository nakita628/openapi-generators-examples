import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  GetWebhookEventResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookEventAttemptsResponseSchema,
  ListWebhookEventsResponseSchema,
  ListWebhooksResponseSchema,
  ReplayWebhookEventResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  UpdateWebhookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(DeleteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        endpoint: z
          .string()
          .meta({
            description: 'The URL where webhook events will be sent.',
            examples: ['https://webhook.example.com/new-handler'],
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .min(1)
          .meta({
            description: 'Array of event types to subscribe to.',
            examples: [['email.sent', 'email.delivered']],
          })
          .exactOptional(),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the webhook.', examples: ['enabled'] })
          .exactOptional(),
      }),
    )
    .output(UpdateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdSigningSecretRotate: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(RotateWebhookSigningSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEvents: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(ListWebhookEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEventsEventId: t.procedure
    .input(z.object({ webhook_id: z.uuid(), event_id: z.string() }))
    .output(GetWebhookEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdEventsEventIdReplay: t.procedure
    .input(z.object({ webhook_id: z.uuid(), event_id: z.string() }))
    .output(ReplayWebhookEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEventsEventIdAttempts: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        event_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(ListWebhookEventAttemptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
