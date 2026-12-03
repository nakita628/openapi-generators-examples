import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anchor_type: Schema.Literals(['APPLICATION', 'ACCOUNT']).pipe(
            Schema.withDecodingDefault(Effect.succeed('APPLICATION')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1NotificationsWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String, body: PatchRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookIdEventTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksLookup: t.procedure
    .output(Schema.toStandardSchemaV1(WebhookLookupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooksLookup: t.procedure
    .output(Schema.toStandardSchemaV1(WebhooksLookupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhooksLookupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsVerifyWebhookSignature: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyWebhookSignatureSchema))
    .output(Schema.toStandardSchemaV1(VerifyWebhookSignatureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventTypes: t.procedure
    .output(Schema.toStandardSchemaV1(EventTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooksEventsEventIdResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          webhook_ids: Schema.optionalKey(WebhookIdsListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsSimulateEvent: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateEventSchema))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
