import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OpeningExplorerLichessSchema, SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const lichessRouter = t.router({
  getLichess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variant: VariantKeySchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
          fen: Schema.optionalKey(Schema.String),
          play: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          speeds: Schema.optionalKey(Schema.Array(SpeedSchema)),
          ratings: Schema.optionalKey(
            Schema.Array(Schema.Literals([0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500])),
          ),
          since: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1952-01'))),
          until: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('3000-12'))),
          moves: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ),
          topGames: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(4)).pipe(
            Schema.withDecodingDefault(Effect.succeed(4)),
          ),
          recentGames: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(4)).pipe(
            Schema.withDecodingDefault(Effect.succeed(4)),
          ),
          history: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpeningExplorerLichessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
