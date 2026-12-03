import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String,
          start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-05T00:00:00')),
          ),
          end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-06T00:00:00')),
          ),
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
