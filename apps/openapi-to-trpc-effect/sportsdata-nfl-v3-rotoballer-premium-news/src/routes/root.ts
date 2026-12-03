import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NewsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatRotoBallerPremiumNews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByDateDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByPlayerIDPlayerid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          playerid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerPremiumNewsByTeamTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          team: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
