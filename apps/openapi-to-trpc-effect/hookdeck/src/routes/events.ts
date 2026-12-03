import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventSchema,
  EventStatusSchema,
  OperatorsSchema,
  RawBodySchema,
  RetriedEventSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
            ).annotate({ description: 'Filter by `successful_at` date using a date operator' }),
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
            Schema.Union([AttemptErrorCodesSchema, Schema.Array(AttemptErrorCodesSchema)]).annotate(
              { description: 'Filter by error code code' },
            ),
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
            ).annotate({ description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' }),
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
            ).annotate({ description: 'Filter by `last_attempt_at` date using a date operator' }),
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
          include: Schema.optionalKey(
            Schema.Literal('data').annotate({
              description: 'Include the data object in the event model',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literals(['last_attempt_at', 'created_at']).annotate({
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
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Event ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdRawBody: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Event ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RawBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Event ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetriedEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsIdMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Event ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
