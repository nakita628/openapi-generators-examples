import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          source_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineHourly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          labels: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          after: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          before: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          limit: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          timezone: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('UTC')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
