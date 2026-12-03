import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ConfigureShardSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseReplicaCountRouter = t.router({
  getActionDecreaseReplicaCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.String,
          NewReplicaCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ReplicaConfiguration: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = ConfigureShardSchema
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
          ReplicasToRemove: Schema.optionalKey(Schema.Array(StringSchema)),
          ApplyImmediately: Schema.Boolean,
          Action: Schema.Literal('DecreaseReplicaCount'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseReplicaCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DecreaseReplicaCount'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
