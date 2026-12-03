import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeUsageLimitsRouter = t.router({
  getActionDescribeUsageLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UsageLimitId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ClusterIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          FeatureType: Schema.optionalKey(
            Schema.Literals(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
          ),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          TagKeys: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown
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
          ),
          TagValues: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown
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
          ),
          Action: Schema.Literal('DescribeUsageLimits'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUsageLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeUsageLimits'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
