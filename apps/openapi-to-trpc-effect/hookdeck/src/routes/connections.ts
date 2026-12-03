import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConnectionPaginatedResultSchema,
  ConnectionSchema,
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
  RuleSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
            ]).annotate({ description: 'Filter by connection IDs' }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ),
              ),
              OperatorsSchema,
              Schema.Array(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[A-z0-9-_]+$/),
                    Schema.makeFilter((input) => [...input].length <= 155, {
                      expected: 'a string of at most 155 characters',
                    }),
                  ),
                ),
              ),
            ]).annotate({ description: 'Filter by connection name' }),
          ),
          destination_id: Schema.optionalKey(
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
            ]).annotate({ description: 'Filter by associated destination IDs' }),
          ),
          source_id: Schema.optionalKey(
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
            ]).annotate({ description: 'Filter by associated source IDs' }),
          ),
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include disabled resources in the response' }),
          ),
          disabled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Date the connection was disabled' }),
          ),
          full_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-_>\s]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({
              description:
                'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
            }),
          ),
          paused_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Date the connection was paused' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'created_at',
                'updated_at',
                'sources.updated_at',
                'sources.created_at',
                'destinations.updated_at',
                'destinations.created_at',
              ]),
              Schema.Array(
                Schema.Literals([
                  'created_at',
                  'updated_at',
                  'sources.updated_at',
                  'sources.created_at',
                  'destinations.updated_at',
                  'destinations.created_at',
                ]),
              ).check(Schema.isBetweenLength(2, 2)),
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
    .output(Schema.toStandardSchemaV1(ConnectionPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ),
              ).annotate({ description: 'A unique name of the connection for the source' }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ),
              ).annotate({ description: 'Description for the connection' }),
            ),
            destination_id: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ description: 'ID of a destination to bind to the connection' }),
            ),
            source_id: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ description: 'ID of a source to bind to the connection' }),
            ),
            destination: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.isPattern(/^[A-z0-9-_]+$/),
                    Schema.makeFilter((input) => [...input].length <= 155, {
                      expected: 'a string of at most 155 characters',
                    }),
                  ).annotate({ description: 'Name for the destination' }),
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 500, {
                          expected: 'a string of at most 500 characters',
                        }),
                      ),
                    ).annotate({ description: 'Description for the destination' }),
                  ),
                  url: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ).annotate({ description: 'Endpoint of the destination' }),
                  ),
                  cli_path: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Path for the CLI destination',
                    }),
                  ),
                  rate_limit: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                    }),
                  ),
                  rate_limit_period: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Literals(['second', 'minute', 'hour', 'concurrent']),
                    ).annotate({
                      description:
                        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                    }),
                  ),
                  http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
                  auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
                  path_forwarding_disabled: Schema.optionalKey(Schema.Boolean),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'description',
                        'url',
                        'cli_path',
                        'rate_limit',
                        'rate_limit_period',
                        'http_method',
                        'auth_method',
                        'path_forwarding_disabled',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Destination input object' }),
            ),
            source: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.isPattern(/^[A-z0-9-_]+$/),
                    Schema.makeFilter((input) => [...input].length <= 155, {
                      expected: 'a string of at most 155 characters',
                    }),
                  ).annotate({ description: 'A unique name for the source' }),
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 500, {
                          expected: 'a string of at most 500 characters',
                        }),
                      ),
                    ).annotate({ description: 'Description for the source' }),
                  ),
                  allowed_http_methods: Schema.optionalKey(SourceAllowedHTTPMethodSchema),
                  custom_response: Schema.optionalKey(SourceCustomResponseSchema),
                  verification: Schema.optionalKey(VerificationConfigSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'description',
                        'allowed_http_methods',
                        'custom_response',
                        'verification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Source input object' }),
            ),
            rules: Schema.optionalKey(Schema.Array(RuleSchema)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'description',
                'destination_id',
                'source_id',
                'destination',
                'source',
                'rules',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ),
              ).annotate({ description: 'A unique name of the connection for the source' }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 500, {
                    expected: 'a string of at most 500 characters',
                  }),
                ),
              ).annotate({ description: 'Description for the connection' }),
            ),
            destination_id: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ description: 'ID of a destination to bind to the connection' }),
            ),
            source_id: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ description: 'ID of a source to bind to the connection' }),
            ),
            destination: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.isPattern(/^[A-z0-9-_]+$/),
                    Schema.makeFilter((input) => [...input].length <= 155, {
                      expected: 'a string of at most 155 characters',
                    }),
                  ).annotate({ description: 'Name for the destination' }),
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 500, {
                          expected: 'a string of at most 500 characters',
                        }),
                      ),
                    ).annotate({ description: 'Description for the destination' }),
                  ),
                  url: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ).annotate({ description: 'Endpoint of the destination' }),
                  ),
                  cli_path: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Path for the CLI destination',
                    }),
                  ),
                  rate_limit: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                    }),
                  ),
                  rate_limit_period: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Literals(['second', 'minute', 'hour', 'concurrent']),
                    ).annotate({
                      description:
                        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                    }),
                  ),
                  http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
                  auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
                  path_forwarding_disabled: Schema.optionalKey(Schema.Boolean),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'description',
                        'url',
                        'cli_path',
                        'rate_limit',
                        'rate_limit_period',
                        'http_method',
                        'auth_method',
                        'path_forwarding_disabled',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Destination input object' }),
            ),
            source: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(
                    Schema.isPattern(/^[A-z0-9-_]+$/),
                    Schema.makeFilter((input) => [...input].length <= 155, {
                      expected: 'a string of at most 155 characters',
                    }),
                  ).annotate({ description: 'A unique name for the source' }),
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 500, {
                          expected: 'a string of at most 500 characters',
                        }),
                      ),
                    ).annotate({ description: 'Description for the source' }),
                  ),
                  allowed_http_methods: Schema.optionalKey(SourceAllowedHTTPMethodSchema),
                  custom_response: Schema.optionalKey(SourceCustomResponseSchema),
                  verification: Schema.optionalKey(VerificationConfigSchema),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'name',
                        'description',
                        'allowed_http_methods',
                        'custom_response',
                        'verification',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Source input object' }),
            ),
            rules: Schema.optionalKey(Schema.Array(RuleSchema)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'description',
                'destination_id',
                'source_id',
                'destination',
                'source',
                'rules',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination_id: Schema.optionalKey(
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
            ]).annotate({ description: 'Filter by associated destination IDs' }),
          ),
          source_id: Schema.optionalKey(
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
            ]).annotate({ description: 'Filter by associated source IDs' }),
          ),
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include disabled resources in the response' }),
          ),
          disabled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Date the connection was disabled' }),
          ),
          paused_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Date the connection was paused' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Count of connections' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['count'].includes(key))),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Connection ID' }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[A-z0-9-_]+$/),
                Schema.makeFilter((input) => [...input].length <= 155, {
                  expected: 'a string of at most 155 characters',
                }),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({ description: 'Description for the connection' }),
          ),
          rules: Schema.optionalKey(Schema.Array(RuleSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ id: Schema.String.annotate({ description: 'ID of the connection' }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Connection ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
