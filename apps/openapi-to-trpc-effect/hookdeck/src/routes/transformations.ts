import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OperatorsSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
} from '../components'

const t = initTRPC.create()

export const transformationsRouter = t.router({
  getTransformations: t.procedure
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
            ]).annotate({ description: 'Filter by transformation IDs' }),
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
            ]).annotate({ description: 'Filter by transformation name' }),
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
    .output(Schema.toStandardSchemaV1(TransformationPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
            code: Schema.String.annotate({
              description: 'JavaScript code to be executed as string',
            }),
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
            code: Schema.String.annotate({
              description: 'JavaScript code to be executed as string',
            }),
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Transformation ID' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({ description: 'JavaScript code to be executed' }),
          ),
          env: Schema.optionalKey(
            Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
              .check(
                Schema.makeFilter((input) =>
                  Object.values(input).every((value) =>
                    Schema.is(Schema.toEncoded(Schema.String))(value),
                  ),
                ),
              )
              .annotate({
                description: 'Key-value environment variables to be passed to the transformation',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the Transformation' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
            webhook_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID of the connection to use for the execution `context`',
              }),
            ),
            code: Schema.optionalKey(
              Schema.String.annotate({ description: 'JavaScript code to be executed' }),
            ),
            transformation_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Transformation ID' }),
            ),
            request: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  headers: Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ])
                    .check(
                      Schema.makeFilter((input) =>
                        Object.values(input).every((value) =>
                          Schema.is(Schema.toEncoded(Schema.String))(value),
                        ),
                      ),
                    )
                    .annotate({ description: 'Headers of the request' }),
                  body: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                      Schema.String,
                    ]).annotate({ description: 'Body of the request' }),
                  ),
                  path: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Path of the request' }),
                  ),
                  query: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'String representation of the query params of the request',
                    }),
                  ),
                  parsed_query: Schema.optionalKey(
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ])
                      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
                      .annotate({ description: 'JSON representation of the query params' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['headers', 'body', 'path', 'query', 'parsed_query'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Request input to use for the transformation execution' }),
            ),
            event_id: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['env', 'webhook_id', 'code', 'transformation_id', 'request', 'event_id'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationExecutorOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          log_level: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error', 'fatal'])),
              Schema.Array(
                Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error', 'fatal'])),
              ),
            ]).annotate({ description: 'Log level of the execution' }),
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
            ]).annotate({ description: 'ID of the connection the execution was run for' }),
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
            ]).annotate({ description: 'ID of the associated issue' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: "ISO date of the transformation's execution" }),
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
          id: Schema.String.annotate({ description: 'Transformation ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationExecutionPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Transformation ID' }),
          execution_id: Schema.String.annotate({ description: 'Execution ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransformationExecutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
