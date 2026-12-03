import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
          regionId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('afa4f624-da9b-54ce-b514-570345dbbdce')),
          ),
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          date: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2018-09-15')),
          ),
          scheduleStart: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-05T00:00:00')),
          ),
          scheduleEnd: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-06T00:00:00')),
          ),
          scheduleUpdatedSince: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-05T00:00:00')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String,
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
