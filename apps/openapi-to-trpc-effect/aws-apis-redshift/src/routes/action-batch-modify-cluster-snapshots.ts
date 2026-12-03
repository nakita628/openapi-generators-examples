import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchModifyClusterSnapshotsRouter = t.router({
  getActionBatchModifyClusterSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SnapshotIdentifierList: Schema.Array(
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
          ManualSnapshotRetentionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Force: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('BatchModifyClusterSnapshots'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchModifyClusterSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('BatchModifyClusterSnapshots'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
