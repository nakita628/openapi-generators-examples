import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttemptErrorCodesSchema,
  BatchOperationPaginatedResultSchema,
  BatchOperationSchema,
  EventStatusSchema,
  OperatorsSchema,
  RequestRejectionCauseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  getBulkEventsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was cancelled' }),
          ),
          completed_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry completed' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was created' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Bulk retry ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Bulk retry ID' }),
              ),
            ]).annotate({ description: 'Filter by bulk retry IDs' }),
          ),
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Event ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Event ID' }),
                    ),
                  ]).annotate({ description: 'Filter by event IDs' }),
                ),
                status: Schema.optionalKey(
                  Schema.Union([EventStatusSchema, Schema.Array(EventStatusSchema)]).annotate({
                    description: 'Lifecyle status of the event',
                  }),
                ),
                webhook_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Webhook ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Webhook ID' }),
                    ),
                  ]).annotate({ description: 'Filter by webhook connection IDs' }),
                ),
                destination_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Destination ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Destination ID' }),
                    ),
                  ]).annotate({ description: 'Filter by destination IDs' }),
                ),
                source_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Source ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                    ),
                  ]).annotate({ description: 'Filter by source IDs' }),
                ),
                attempts: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by number of attempts' }),
                ),
                response_status: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(200),
                        Schema.isLessThanOrEqualTo(600),
                      ),
                      OperatorsSchema,
                      Schema.Array(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(600),
                        ),
                      ),
                    ]),
                  ).annotate({ description: 'Filter by HTTP response status code' }),
                ),
                successful_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ).annotate({
                    description: 'Filter by `successful_at` date using a date operator',
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by `created_at` date using a date operator' }),
                ),
                error_code: Schema.optionalKey(
                  Schema.Union([
                    AttemptErrorCodesSchema,
                    Schema.Array(AttemptErrorCodesSchema),
                  ]).annotate({ description: 'Filter by error code code' }),
                ),
                cli_id: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(
                        Schema.Struct({
                          any: Schema.optionalKey(Schema.Boolean),
                          all: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['any', 'all'].includes(key)),
                        ),
                      ),
                      Schema.Array(Schema.String),
                    ]),
                  ).annotate({
                    description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.',
                  }),
                ),
                last_attempt_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ).annotate({
                    description: 'Filter by `last_attempt_at` date using a date operator',
                  }),
                ),
                search_term: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 3, {
                      expected: 'a string of at least 3 characters',
                    }),
                  ).annotate({
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                cli_user_id: Schema.optionalKey(
                  Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
                ),
                issue_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
                event_data_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
                bulk_retry_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'status',
                      'webhook_id',
                      'destination_id',
                      'source_id',
                      'attempts',
                      'response_status',
                      'successful_at',
                      'created_at',
                      'error_code',
                      'cli_id',
                      'last_attempt_at',
                      'search_term',
                      'headers',
                      'body',
                      'parsed_query',
                      'path',
                      'cli_user_id',
                      'issue_id',
                      'event_data_id',
                      'bulk_retry_id',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
              }),
          ),
          query_partial_match: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow partial filter match on query property',
            }),
          ),
          in_progress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the bulk retry is currently in progress',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Event ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Event ID' }),
                      ),
                    ]).annotate({ description: 'Filter by event IDs' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Union([EventStatusSchema, Schema.Array(EventStatusSchema)]).annotate({
                      description: 'Lifecyle status of the event',
                    }),
                  ),
                  webhook_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Webhook ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Webhook ID' }),
                      ),
                    ]).annotate({ description: 'Filter by webhook connection IDs' }),
                  ),
                  destination_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Destination ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Destination ID' }),
                      ),
                    ]).annotate({ description: 'Filter by destination IDs' }),
                  ),
                  source_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Source ID' }),
                      ),
                    ]).annotate({ description: 'Filter by source IDs' }),
                  ),
                  attempts: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      OperatorsSchema,
                    ]).annotate({ description: 'Filter by number of attempts' }),
                  ),
                  response_status: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(600),
                        ),
                        OperatorsSchema,
                        Schema.Array(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(600),
                          ),
                        ),
                      ]),
                    ).annotate({ description: 'Filter by HTTP response status code' }),
                  ),
                  successful_at: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        OperatorsSchema,
                      ]),
                    ).annotate({
                      description: 'Filter by `successful_at` date using a date operator',
                    }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]).annotate({
                      description: 'Filter by `created_at` date using a date operator',
                    }),
                  ),
                  error_code: Schema.optionalKey(
                    Schema.Union([
                      AttemptErrorCodesSchema,
                      Schema.Array(AttemptErrorCodesSchema),
                    ]).annotate({ description: 'Filter by error code code' }),
                  ),
                  cli_id: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            any: Schema.optionalKey(Schema.Boolean),
                            all: Schema.optionalKey(Schema.Boolean),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['any', 'all'].includes(key)),
                          ),
                        ),
                        Schema.Array(Schema.String),
                      ]),
                    ).annotate({
                      description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.',
                    }),
                  ),
                  last_attempt_at: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        OperatorsSchema,
                      ]),
                    ).annotate({
                      description: 'Filter by `last_attempt_at` date using a date operator',
                    }),
                  ),
                  search_term: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                    ).annotate({
                      description:
                        'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                    }),
                  ),
                  headers: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description: 'URL Encoded string of the JSON to match to the data headers',
                    }),
                  ),
                  body: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description: 'URL Encoded string of the JSON to match to the data body',
                    }),
                  ),
                  parsed_query: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description:
                        'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                    }),
                  ),
                  path: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'URL Encoded string of the value to match partially to the path',
                    }),
                  ),
                  cli_user_id: Schema.optionalKey(
                    Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
                  ),
                  issue_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]),
                  ),
                  event_data_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]),
                  ),
                  bulk_retry_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'status',
                        'webhook_id',
                        'destination_id',
                        'source_id',
                        'attempts',
                        'response_status',
                        'successful_at',
                        'created_at',
                        'error_code',
                        'cli_id',
                        'last_attempt_at',
                        'search_term',
                        'headers',
                        'body',
                        'parsed_query',
                        'path',
                        'cli_user_id',
                        'issue_id',
                        'event_data_id',
                        'bulk_retry_id',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Filter properties for the events to be included in the bulk retry',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Event ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Event ID' }),
                    ),
                  ]).annotate({ description: 'Filter by event IDs' }),
                ),
                status: Schema.optionalKey(
                  Schema.Union([EventStatusSchema, Schema.Array(EventStatusSchema)]).annotate({
                    description: 'Lifecyle status of the event',
                  }),
                ),
                webhook_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Webhook ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Webhook ID' }),
                    ),
                  ]).annotate({ description: 'Filter by webhook connection IDs' }),
                ),
                destination_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Destination ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Destination ID' }),
                    ),
                  ]).annotate({ description: 'Filter by destination IDs' }),
                ),
                source_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Source ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                    ),
                  ]).annotate({ description: 'Filter by source IDs' }),
                ),
                attempts: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by number of attempts' }),
                ),
                response_status: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(200),
                        Schema.isLessThanOrEqualTo(600),
                      ),
                      OperatorsSchema,
                      Schema.Array(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(200),
                          Schema.isLessThanOrEqualTo(600),
                        ),
                      ),
                    ]),
                  ).annotate({ description: 'Filter by HTTP response status code' }),
                ),
                successful_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ).annotate({
                    description: 'Filter by `successful_at` date using a date operator',
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by `created_at` date using a date operator' }),
                ),
                error_code: Schema.optionalKey(
                  Schema.Union([
                    AttemptErrorCodesSchema,
                    Schema.Array(AttemptErrorCodesSchema),
                  ]).annotate({ description: 'Filter by error code code' }),
                ),
                cli_id: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(
                        Schema.Struct({
                          any: Schema.optionalKey(Schema.Boolean),
                          all: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['any', 'all'].includes(key)),
                        ),
                      ),
                      Schema.Array(Schema.String),
                    ]),
                  ).annotate({
                    description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.',
                  }),
                ),
                last_attempt_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ).annotate({
                    description: 'Filter by `last_attempt_at` date using a date operator',
                  }),
                ),
                search_term: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 3, {
                      expected: 'a string of at least 3 characters',
                    }),
                  ).annotate({
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                cli_user_id: Schema.optionalKey(
                  Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
                ),
                issue_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
                event_data_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
                bulk_retry_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'status',
                      'webhook_id',
                      'destination_id',
                      'source_id',
                      'attempts',
                      'response_status',
                      'successful_at',
                      'created_at',
                      'error_code',
                      'cli_id',
                      'last_attempt_at',
                      'search_term',
                      'headers',
                      'body',
                      'parsed_query',
                      'path',
                      'cli_user_id',
                      'issue_id',
                      'event_data_id',
                      'bulk_retry_id',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Filter properties for the events to be included in the bulk retry',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            estimated_batch: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of batches required to complete the bulk retry',
              }),
            ),
            estimated_count: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of estimated events to be retried',
              }),
            ),
            progress: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ).annotate({ description: 'Progression of the batch operations, values 0 - 1' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['estimated_batch', 'estimated_count', 'progress'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetryIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was cancelled' }),
          ),
          completed_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry completed' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was created' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Bulk retry ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Bulk retry ID' }),
              ),
            ]).annotate({ description: 'Filter by bulk retry IDs' }),
          ),
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cause: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]).annotate({ description: 'The cause of the ignored event' }),
                ),
                webhook_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]).annotate({ description: 'Connection ID of the ignored event' }),
                ),
                transformation_id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description:
                      'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['cause', 'webhook_id', 'transformation_id'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Filter by the bulk retry ignored event query object' }),
          ),
          query_partial_match: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow partial filter match on query property',
            }),
          ),
          in_progress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the bulk retry is currently in progress',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  cause: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]).annotate({ description: 'The cause of the ignored event' }),
                  ),
                  webhook_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]).annotate({ description: 'Connection ID of the ignored event' }),
                  ),
                  transformation_id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({
                      description:
                        'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['cause', 'webhook_id', 'transformation_id'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Filter by the bulk retry ignored event query object' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cause: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]).annotate({ description: 'The cause of the ignored event' }),
                ),
                webhook_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]).annotate({ description: 'Connection ID of the ignored event' }),
                ),
                transformation_id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description:
                      'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['cause', 'webhook_id', 'transformation_id'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Filter by the bulk retry ignored event query object' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            estimated_batch: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of batches required to complete the bulk retry',
              }),
            ),
            estimated_count: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of estimated events to be retried',
              }),
            ),
            progress: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ).annotate({ description: 'Progression of the batch operations, values 0 - 1' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['estimated_batch', 'estimated_count', 'progress'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetryIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was cancelled' }),
          ),
          completed_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry completed' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by date the bulk retry was created' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Bulk retry ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Bulk retry ID' }),
              ),
            ]).annotate({ description: 'Filter by bulk retry IDs' }),
          ),
          in_progress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the bulk retry is currently in progress',
            }),
          ),
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Request ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Request ID' }),
                    ),
                  ]).annotate({ description: 'Filter by requests IDs' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['accepted', 'rejected']).annotate({
                    description: 'Filter by status',
                  }),
                ),
                rejection_cause: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      RequestRejectionCauseSchema,
                      Schema.Array(RequestRejectionCauseSchema),
                    ]),
                  ).annotate({ description: 'Filter by rejection cause' }),
                ),
                source_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Source ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                    ),
                  ]).annotate({ description: 'Filter by source IDs' }),
                ),
                verified: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Filter by verification status' }),
                ),
                search_term: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 3, {
                      expected: 'a string of at least 3 characters',
                    }),
                  ).annotate({
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                ignored_count: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                    Schema.Array(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                  ]).annotate({ description: 'Filter by count of ignored events' }),
                ),
                events_count: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                    Schema.Array(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                  ]).annotate({ description: 'Filter by count of events' }),
                ),
                ingested_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by event ingested date' }),
                ),
                bulk_retry_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
                include: Schema.optionalKey(Schema.Literal('data')),
                order_by: Schema.optionalKey(
                  Schema.Literals(['ingested_at', 'created_at']).annotate({
                    description: 'Sort key',
                  }),
                ),
                dir: Schema.optionalKey(
                  Schema.Literals(['asc', 'desc']).annotate({ description: 'Sort direction' }),
                ),
                limit: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(255),
                  ).annotate({ description: 'Result set size' }),
                ),
                next: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description: 'The ID to provide in the query to get the next set of results',
                  }),
                ),
                prev: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description:
                      'The ID to provide in the query to get the previous set of results',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'status',
                      'rejection_cause',
                      'source_id',
                      'verified',
                      'search_term',
                      'headers',
                      'body',
                      'parsed_query',
                      'path',
                      'ignored_count',
                      'events_count',
                      'ingested_at',
                      'bulk_retry_id',
                      'include',
                      'order_by',
                      'dir',
                      'limit',
                      'next',
                      'prev',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
              }),
          ),
          query_partial_match: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow partial filter match on query property',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Request ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Request ID' }),
                      ),
                    ]).annotate({ description: 'Filter by requests IDs' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Literals(['accepted', 'rejected']).annotate({
                      description: 'Filter by status',
                    }),
                  ),
                  rejection_cause: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        RequestRejectionCauseSchema,
                        Schema.Array(RequestRejectionCauseSchema),
                      ]),
                    ).annotate({ description: 'Filter by rejection cause' }),
                  ),
                  source_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({ description: 'Source ID' }),
                      ),
                    ]).annotate({ description: 'Filter by source IDs' }),
                  ),
                  verified: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Filter by verification status' }),
                  ),
                  search_term: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                    ).annotate({
                      description:
                        'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                    }),
                  ),
                  headers: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description: 'URL Encoded string of the JSON to match to the data headers',
                    }),
                  ),
                  body: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description: 'URL Encoded string of the JSON to match to the data body',
                    }),
                  ),
                  parsed_query: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    ]).annotate({
                      description:
                        'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                    }),
                  ),
                  path: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'URL Encoded string of the value to match partially to the path',
                    }),
                  ),
                  ignored_count: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      OperatorsSchema,
                      Schema.Array(
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ]).annotate({ description: 'Filter by count of ignored events' }),
                  ),
                  events_count: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      OperatorsSchema,
                      Schema.Array(
                        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                      ),
                    ]).annotate({ description: 'Filter by count of events' }),
                  ),
                  ingested_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]).annotate({ description: 'Filter by event ingested date' }),
                  ),
                  bulk_retry_id: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ),
                      ),
                    ]),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'status',
                        'rejection_cause',
                        'source_id',
                        'verified',
                        'search_term',
                        'headers',
                        'body',
                        'parsed_query',
                        'path',
                        'ignored_count',
                        'events_count',
                        'ingested_at',
                        'bulk_retry_id',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['query'].includes(key))),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Request ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Request ID' }),
                    ),
                  ]).annotate({ description: 'Filter by requests IDs' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['accepted', 'rejected']).annotate({
                    description: 'Filter by status',
                  }),
                ),
                rejection_cause: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      RequestRejectionCauseSchema,
                      Schema.Array(RequestRejectionCauseSchema),
                    ]),
                  ).annotate({ description: 'Filter by rejection cause' }),
                ),
                source_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'Source ID' }),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Source ID' }),
                    ),
                  ]).annotate({ description: 'Filter by source IDs' }),
                ),
                verified: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Filter by verification status' }),
                ),
                search_term: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 3, {
                      expected: 'a string of at least 3 characters',
                    }),
                  ).annotate({
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ]).annotate({
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                ignored_count: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                    Schema.Array(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                  ]).annotate({ description: 'Filter by count of ignored events' }),
                ),
                events_count: Schema.optionalKey(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    OperatorsSchema,
                    Schema.Array(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                  ]).annotate({ description: 'Filter by count of events' }),
                ),
                ingested_at: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]).annotate({ description: 'Filter by event ingested date' }),
                ),
                bulk_retry_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ),
                    ),
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'status',
                      'rejection_cause',
                      'source_id',
                      'verified',
                      'search_term',
                      'headers',
                      'body',
                      'parsed_query',
                      'path',
                      'ignored_count',
                      'events_count',
                      'ingested_at',
                      'bulk_retry_id',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            estimated_batch: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of batches required to complete the bulk retry',
              }),
            ),
            estimated_count: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Number of estimated events to be retried',
              }),
            ),
            progress: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ).annotate({ description: 'Progression of the batch operations, values 0 - 1' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['estimated_batch', 'estimated_count', 'progress'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetryIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bulk retry ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
