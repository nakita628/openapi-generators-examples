import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order: OrderingSchema.pipe(Schema.withDecodingDefault(Effect.succeed('descending'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseApplicationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1App: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          get_if_exists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          }),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
          rateLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))).annotate({
              jsonSchemaExamples: [1000],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique identifier for the application',
              jsonSchemaExamples: ['unique-app-identifier'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
          rateLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))).annotate({
              jsonSchemaExamples: [1000],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique identifier for the application',
              jsonSchemaExamples: ['unique-app-identifier'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptEndpointEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          status: Schema.optionalKey(Schema.NullOr(MessageStatusSchema)),
          status_code_class: Schema.optionalKey(Schema.NullOr(StatusCodeClassSchema)),
          event_types: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageAttemptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptMsgMsgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: "The endpoint's ID or UID",
              jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          status: Schema.optionalKey(Schema.NullOr(MessageStatusSchema)),
          status_code_class: Schema.optionalKey(Schema.NullOr(StatusCodeClassSchema)),
          event_types: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageAttemptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order: OrderingSchema.pipe(Schema.withDecodingDefault(Effect.succeed('descending'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseEndpointOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          channels: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['project_1337'] }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
            ).annotate({
              description: 'List of message channels this endpoint listens to (omit for all)',
              jsonSchemaExamples: [['project_123', 'group_2']],
            }),
          ),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['An example endpoint name'],
          }),
          disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [false] },
          ),
          filterTypes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
          ),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          rateLimit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          secret: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
            ).annotate({
              description:
                "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
              jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique identifier for the endpoint',
              jsonSchemaExamples: ['unique-endpoint-identifier'],
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          channels: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['project_1337'] }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
            ).annotate({
              description: 'List of message channels this endpoint listens to (omit for all)',
              jsonSchemaExamples: [['project_123', 'group_2']],
            }),
          ),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['An example endpoint name'],
          }),
          disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [false] },
          ),
          filterTypes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
          ),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          rateLimit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          uid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique identifier for the endpoint',
              jsonSchemaExamples: ['unique-endpoint-identifier'],
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdEndpointEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointHeadersOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdMsg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          status: Schema.optionalKey(Schema.NullOr(MessageStatusSchema)),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseEndpointMessageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          since: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecoverOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdReplayMissing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          since: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplayOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointSecretOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          key: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
            ).annotate({
              description:
                "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
              jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          since: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdTransformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointTransformationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointIdTransformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          code: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 10, {
                  expected: 'a string of at least 10 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 51200, {
                  expected: 'a string of at most 51200 characters',
                }),
              ),
            ),
          ),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseIntegrationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdIntegration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Example Integration'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integ_id: Schema.String.annotate({
            jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integ_id: Schema.String.annotate({
            jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Example Integration'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdIntegrationIntegId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integ_id: Schema.String.annotate({
            jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdIntegrationIntegIdKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integ_id: Schema.String.annotate({
            jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationKeyOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdIntegrationIntegIdKeyRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integ_id: Schema.String.annotate({
            jsonSchemaExamples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationKeyOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          event_types: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          with_content: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          application: Schema.optionalKey(Schema.NullOr(ApplicationInSchema)),
          channels: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['project_1337'] }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
            ).annotate({
              description: 'List of free-form identifiers that endpoints can filter by',
              jsonSchemaExamples: [['project_123', 'group_2']],
            }),
          ),
          eventId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique identifier for the message',
              jsonSchemaExamples: ['evt_pNZKtWg8Azow'],
            }),
          ),
          eventType: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
          payload: Schema.Struct({}).annotate({
            jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
          }),
          payloadRetentionPeriod: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(90),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
            .annotate({
              description: 'The retention period for the payload (in days).',
              jsonSchemaExamples: [90],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttempt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          endpoint_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: "The endpoint's ID or UID",
              jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          status: Schema.optionalKey(Schema.NullOr(MessageStatusSchema)),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageAttemptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attempt_id: Schema.String.annotate({
            jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageAttemptOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attempt_id: Schema.String.annotate({
            jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageEndpointOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttempt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          event_types: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['user.signup'] }),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['project_1337'] }),
          ),
          status: Schema.optionalKey(Schema.NullOr(MessageStatusSchema)),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseMessageAttemptEndpointOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The endpoint's ID or UID",
            jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The message's ID or eventID",
            jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthAppPortalAccessAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          featureFlags: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
          )
            .check(Schema.isUnique())
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ jsonSchemaExamples: [[]] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPortalAccessOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthAppAppIdExpireAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          expiry: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(259200),
              ),
            ).annotate({
              description: 'How many seconds until the old key is expired.',
              jsonSchemaExamples: [60],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthDashboardAccessAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: "The application's ID or UID",
            jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardAccessOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BackgroundTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order: OrderingSchema.pipe(Schema.withDecodingDefault(Effect.succeed('descending'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseBackgroundTaskOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BackgroundTaskTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: Schema.String.annotate({
            jsonSchemaExamples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackgroundTaskOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iterator: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['user.signup'] }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          with_content: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseEventTypeOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EventType: t.procedure
    .input(Schema.toStandardSchemaV1(EventTypeInSchema))
    .output(Schema.toStandardSchemaV1(EventTypeOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventTypeEventTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EventTypeEventTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [false] },
          ),
          description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
          featureFlag: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
          ),
          schemas: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Struct({}).annotate({
                  jsonSchemaExamples: [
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
              ),
            ).annotate({
              description: 'The schema for the event type for a specific version as a JSON schema.',
              jsonSchemaExamples: [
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
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EventTypeEventTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
          expunge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
