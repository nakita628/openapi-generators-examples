import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttlePathMappingsRouter = t.router({
  getShuttlePathMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttlePathMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttlePathMappings: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttlePathMappingCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ShuttlePathMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttlePathMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_path_mapping_id: Schema.String,
          is_path_skipped: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this source path should be skipped during the migration.',
              jsonSchemaExamples: [true],
            }),
          ),
          source: Schema.optionalKey(
            (() => {
              const M0 = ShuttlePathMappingLocationInputSchema
              const M1 = Schema.Unknown.annotate({
                description: 'The source location to migrate from.',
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
          target: Schema.optionalKey(
            Schema.Union([
              ShuttlePathMappingTargetLocationInputSchema,
              Schema.NullOr(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              ).annotate({
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              }),
            ]).annotate({
              description:
                'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
              jsonSchemaExamples: [
                {
                  type: 'account',
                  path: '/HR Migration',
                  account: { email: 'admin@company.box.com' },
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttlePathMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
