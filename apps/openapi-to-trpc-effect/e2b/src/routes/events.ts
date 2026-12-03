import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          orderAsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSandboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          orderAsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WebhookDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookCreateSchema))
    .output(Schema.toStandardSchemaV1(WebhookCreationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(WebhookDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsWebhooksWebhookID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ webhookID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsWebhooksWebhookID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookID: Schema.String.check(Schema.isUUID()),
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Webhook user friendly name' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          events: Schema.optionalKey(Schema.Array(Schema.String)),
          signatureSecret: Schema.optionalKey(
            Schema.String.annotate({ description: 'Secret used to sign the webhook payloads' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDDeliveries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookID: Schema.String.check(Schema.isUUID()),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          orderAsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          deliveryStatus: Schema.optionalKey(Schema.Array(Schema.Literals(['success', 'failed']))),
          eventType: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeliveriesListPayloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookID: Schema.String.check(Schema.isUUID()),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeliveryStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
