import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CustomSchema,
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SubscriptionSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_id: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
          id_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          populate: Schema.optionalKey(Schema.String),
          results_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          select: Schema.optionalKey(Schema.String),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-id'))),
          until: Schema.optionalKey(Schema.String),
          until_id: Schema.optionalKey(Schema.String),
          timeout_s: Schema.optionalKey(Schema.Number),
          id: Schema.optionalKey(IdReadOnlySchema),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          topic_filter: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          database_hold_time_h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          populate_events: Schema.optionalKey(Schema.Boolean),
          verify_target_certificate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ResponseEnvelopeSchema
          const M1 = Schema.Struct({
            results: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionSchema))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          custom: Schema.optionalKey(CustomSchema),
          database_hold_time_h: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
              jsonSchemaExamples: [2],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Additional field to add some notes about this subscription.',
              jsonSchemaExamples: ['Item events'],
            }),
          ),
          events_url: Schema.optionalKey(UrlSchema),
          populate_events: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
            }),
          ),
          target_delivery_last_failure: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
              readOnly: true,
            }),
          ),
          target_delivery_status: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
              readOnly: true,
            }),
          ),
          target_retry: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
            }),
          ),
          target_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
            }),
          ),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          topic_filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
              jsonSchemaExamples: ['items/#'],
            }),
          ),
          url: Schema.optionalKey(UrlSchema),
          verify_target_certificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdReadOnlySchema,
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_id: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
          id_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          populate: Schema.optionalKey(Schema.String),
          results_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          select: Schema.optionalKey(Schema.String),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-id'))),
          until: Schema.optionalKey(Schema.String),
          until_id: Schema.optionalKey(Schema.String),
          timeout_s: Schema.optionalKey(Schema.Number),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          'topic.resource_type': Schema.optionalKey(EventTopicResourceTypeSchema),
          'topic.action': Schema.optionalKey(EventTopicActionSchema),
          'topic.resource': Schema.optionalKey(IdReadOnlySchema),
          time_event: Schema.optionalKey(TimeExpireSchema),
          time_expire: Schema.optionalKey(TimeExpireSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ResponseEnvelopeSchema
          const M1 = Schema.Struct({ results: Schema.optionalKey(Schema.Array(EventSchema)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
