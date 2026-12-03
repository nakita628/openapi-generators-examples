import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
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
            ]).annotate({ description: 'Filter by source IDs' }),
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
            ]).annotate({ description: 'The source name' }),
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
            ]).annotate({ description: 'Date the source was disabled' }),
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
    .output(Schema.toStandardSchemaV1(SourcePaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
        ).check(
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
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
        ).check(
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
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Literal('verification.configs')),
          id: Schema.String.annotate({ description: 'Source ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Source ID' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique name for the source' }),
          ),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ id: Schema.String.annotate({ description: 'ID of the source' }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Source ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Source ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Source ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Source ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
