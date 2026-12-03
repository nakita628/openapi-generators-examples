import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CalendarReleaseTypeSchema } from '../components'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarRadarrIcs: t.procedure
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
          releaseTypes: Schema.optionalKey(Schema.Array(CalendarReleaseTypeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
