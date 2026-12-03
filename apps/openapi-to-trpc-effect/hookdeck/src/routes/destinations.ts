import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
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
            ]).annotate({ description: 'Filter by destination IDs' }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[A-z0-9-_]+$/),
                Schema.makeFilter((input) => [...input].length <= 155, {
                  expected: 'a string of at most 155 characters',
                }),
              ),
              OperatorsSchema,
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ),
              ),
            ]).annotate({ description: 'The destination name' }),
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
            ]).annotate({ description: 'Date the destination was disabled' }),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
            ]).annotate({ description: 'HTTP endpoint of the destination' }),
          ),
          cli_path: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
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
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ]).annotate({ description: 'Path for the CLI destination' }),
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
    .output(Schema.toStandardSchemaV1(DestinationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
              Schema.NullOr(Schema.Literals(['second', 'minute', 'hour', 'concurrent'])).annotate({
                description:
                  'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
              }),
            ),
            http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
            auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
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
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
              Schema.NullOr(Schema.Literals(['second', 'minute', 'hour', 'concurrent'])).annotate({
                description:
                  'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
              }),
            ),
            http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
            auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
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
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Destination ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Destination ID' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'Name for the destination' }),
          ),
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
            Schema.NullOr(Schema.String).annotate({ description: 'Path for the CLI destination' }),
          ),
          rate_limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            }),
          ),
          rate_limit_period: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['second', 'minute', 'hour', 'concurrent'])).annotate({
              description:
                'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            }),
          ),
          http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
          auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
          path_forwarding_disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ id: Schema.String.annotate({ description: 'ID of the destination' }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Destination ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Destination ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Destination ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Destination ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
