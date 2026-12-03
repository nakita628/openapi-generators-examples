import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { CallListSchema, CallSchema, CallTranscriptTurnSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CallListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallIdRecording: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsIdTranscript: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CallTranscriptTurnSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({
              description: 'A list of conversation ids to fetch calls for. Maximum 20.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
          data: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = CallSchema
                const M1 = Schema.Struct({
                  transcript: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description: 'The call transcript if available, otherwise an empty array.',
                    }),
                  ),
                  transcript_status: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The status of the transcript if available.',
                    }),
                  ),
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
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
