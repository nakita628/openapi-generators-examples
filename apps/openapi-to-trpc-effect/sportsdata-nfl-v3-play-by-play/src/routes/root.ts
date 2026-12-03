import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatPlayByPlaySeasonWeekHometeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          hometeam: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayByPlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayByPlayDeltaSeasonWeekMinutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          season: Schema.String,
          week: Schema.String,
          minutes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSimulatedPlayByPlayNumberofplays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['XML', 'JSON']).pipe(
            Schema.withDecodingDefault(Effect.succeed('XML')),
          ),
          numberofplays: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
