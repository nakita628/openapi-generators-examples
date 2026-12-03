import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ListV2LoggingLevelsResponseSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v2LoggingLevelRouter = t.router({
  getV2LoggingLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetType: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListV2LoggingLevelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoggingLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logTarget: Schema.Struct({
            targetType: Schema.optionalKey(
              (() => {
                const M0 = LogTargetTypeSchema
                const M1 = Schema.Unknown.annotate({ description: 'The target type.' })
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
            targetName: Schema.optionalKey(
              (() => {
                const M0 = LogTargetNameSchema
                const M1 = Schema.Unknown.annotate({ description: 'The target name.' })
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
          }).annotate({ description: 'A log target.' }),
          logLevel: Schema.Literals(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']).annotate({
            description: 'The log level.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
