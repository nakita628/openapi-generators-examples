import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  postV0DataPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String, pretty: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = _200ResultSchema
          const M1 = _200ProvenanceSchema
          const M2 = _200MetricsSchema
          const M3 = _200ExplanationsSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
