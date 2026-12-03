import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  GetGlobalSettingsResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .output(Schema.toStandardSchemaV1(GetGlobalSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BusinessCalling: Schema.optionalKey(
            Schema.Struct({
              CdrBucket: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon S3 bucket designated for call detail record storage.',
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({
              description:
                "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
            }),
          ),
          VoiceConnector: Schema.optionalKey(
            Schema.Struct({
              CdrBucket: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon S3 bucket designated for call detail record storage.',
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({
              description:
                'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPhoneNumber: t.procedure
    .output(Schema.toStandardSchemaV1(GetPhoneNumberSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CallingName: Schema.String.check(Schema.isPattern(/^$|^[a-zA-Z0-9 ]{2,15}$/)).annotate({
            description: 'The default outbound calling name for the account.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
