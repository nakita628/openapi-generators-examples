import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarSonarrIcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pastDays: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(7)),
          ),
          futureDays: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(28)),
          ),
          tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          unmonitored: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          premieresOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          asAllDay: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
