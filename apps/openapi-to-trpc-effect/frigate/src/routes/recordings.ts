import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordingsStorage: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecordingsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsUnavailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          before: Schema.optionalKey(Schema.Number),
          after: Schema.optionalKey(Schema.Number),
          scale: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecordingsStartStartEndEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.annotate({ description: 'Start timestamp (unix)' }),
          end: Schema.Number.annotate({ description: 'End timestamp (unix)' }),
          keep: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
