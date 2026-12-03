import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['user_2abcDEF'] }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ana@example.com'] }),
          ),
          trace_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
              jsonSchemaExamples: ['1234567890abcdef1234567890abcdef'],
            }),
          ),
          type: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['sess_2abcDEF'] }),
          ),
          impersonator_user_id: Schema.optionalKey(Schema.String),
          ip_address: Schema.optionalKey(Schema.String),
          payload_filter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          payload_fields: Schema.optionalKey(Schema.String),
          filter_match: Schema.Literals(['all', 'any']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          event_time_after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1705315800000] }),
          ),
          event_time_before: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1705319400000] }),
          ),
          end_user_facing_only: Schema.optionalKey(Schema.Boolean),
          view: Schema.Literals(['flat', 'grouped']).pipe(
            Schema.withDecodingDefault(Effect.succeed('grouped')),
          ),
          group_type: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Union([
              (() => {
                const M0 = LogSchema
                const M1 = Schema.Struct({ object: Schema.Literal('log') })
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
              (() => {
                const M0 = LogGroupSchema
                const M1 = Schema.Struct({ object: Schema.Literal('log_group') })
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
            ]),
          ).annotate({
            description:
              'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          }),
          cursor: Schema.optionalKey(
            Schema.Struct({
              starting_after: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Cursor to fetch the next page of results.',
                }),
              ),
              ending_before: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Cursor to fetch the previous page of results.',
                }),
              ),
              has_next_page: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                }),
              ),
              next_page_status: Schema.optionalKey(
                Schema.Literals(['true', 'false', 'unknown']).annotate({
                  description:
                    'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                }),
              ),
              retention_limit_reached: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                }),
              ),
              retention_days: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                }),
              ),
              retention_floor: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                  }),
              ),
              searched_from: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                  }),
              ),
              searched_to: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                  }),
              ),
            }).annotate({ description: 'Cursor information for pagination.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String.annotate({ jsonSchemaExamples: ['sign_in.*'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsTypes: t.procedure.output(Schema.toStandardSchemaV1(LogSchemaListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsGroupsGroupIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          started_at: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Union([
              (() => {
                const M0 = LogSchema
                const M1 = Schema.Struct({ object: Schema.Literal('log') })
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
              (() => {
                const M0 = LogGroupSchema
                const M1 = Schema.Struct({ object: Schema.Literal('log_group') })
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
            ]),
          ).annotate({
            description:
              'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          }),
          cursor: Schema.optionalKey(
            Schema.Struct({
              starting_after: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Cursor to fetch the next page of results.',
                }),
              ),
              ending_before: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Cursor to fetch the previous page of results.',
                }),
              ),
              has_next_page: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                }),
              ),
              next_page_status: Schema.optionalKey(
                Schema.Literals(['true', 'false', 'unknown']).annotate({
                  description:
                    'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                }),
              ),
              retention_limit_reached: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                }),
              ),
              retention_days: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                }),
              ),
              retention_floor: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                  }),
              ),
              searched_from: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                  }),
              ),
              searched_to: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                  }),
              ),
            }).annotate({ description: 'Cursor information for pagination.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsEventTimeAndId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_time_and_id: Schema.String.annotate({
            jsonSchemaExamples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogWithPayloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
