import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ anchor_type: v.optional(v.picklist(['APPLICATION', 'ACCOUNT']), 'APPLICATION') }),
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
    .input(v.object({ webhook_id: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1NotificationsWebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: v.string(), body: PatchRequestSchema }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookIdEventTypes: t.procedure
    .input(v.object({ webhook_id: v.string() }))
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
    .input(v.object({ webhook_lookup_id: v.string() }))
    .output(WebhooksLookupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(v.object({ webhook_lookup_id: v.string() }))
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
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer()), 10),
        start_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
        event_type: v.optional(v.string()),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventsEventId: t.procedure
    .input(
      v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooksEventsEventIdResend: t.procedure
    .input(
      v.object({
        event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)),
        webhook_ids: v.optional(WebhookIdsListSchema),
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
