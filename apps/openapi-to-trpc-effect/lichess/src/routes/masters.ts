import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OpeningExplorerMastersSchema } from '../components'

const t = initTRPC.create()

export const mastersRouter = t.router({
  getMasters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fen: Schema.optionalKey(Schema.String),
          play: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          since: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1952-01'))),
          until: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('3000-12'))),
          moves: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          topGames: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(15)).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpeningExplorerMastersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMastersPgnGameId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
