import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventListSchema,
  EventSchema,
  EventTypeListSchema,
  PatchRequestSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureResponseSchema,
  VerifyWebhookSignatureSchema,
  WebhookIdsListSchema,
  WebhookListSchema,
  WebhookLookupListSchema,
  WebhookSchema,
  WebhooksLookupSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1NotificationsWebhooks: t.procedure
    .input(
      z.object({
        anchor_type: z.enum(['APPLICATION', 'ACCOUNT']).default('APPLICATION').exactOptional(),
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1NotificationsWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string(), body: PatchRequestSchema }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookIdEventTypes: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .output(EventTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksLookup: t.procedure.output(WebhookLookupListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1NotificationsWebhooksLookup: t.procedure.output(WebhooksLookupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(z.object({ webhook_lookup_id: z.string() }))
    .output(WebhooksLookupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(z.object({ webhook_lookup_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsVerifyWebhookSignature: t.procedure
    .input(VerifyWebhookSignatureSchema)
    .output(VerifyWebhookSignatureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NotificationsWebhooksEvents: t.procedure
    .input(
      z.object({
        page_size: z.int().default(10).exactOptional(),
        start_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
        event_type: z.string().exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventsEventId: t.procedure
    .input(
      z.object({
        event_id: z
          .string()
          .regex(/^[a-zA-Z0-9]+$/)
          .max(50),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooksEventsEventIdResend: t.procedure
    .input(
      z.object({
        event_id: z
          .string()
          .regex(/^[a-zA-Z0-9]+$/)
          .max(50),
        webhook_ids: WebhookIdsListSchema.exactOptional(),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsSimulateEvent: t.procedure
    .input(SimulateEventSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
