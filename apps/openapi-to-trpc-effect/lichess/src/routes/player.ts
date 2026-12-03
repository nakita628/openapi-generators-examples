import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SpeedSchema, VariantKeySchema } from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          player: Schema.String,
          color: Schema.Literals(['white', 'black']),
          variant: VariantKeySchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
          fen: Schema.optionalKey(Schema.String),
          play: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          speeds: Schema.optionalKey(Schema.Array(SpeedSchema)),
          modes: Schema.optionalKey(Schema.Array(Schema.Literals(['casual', 'rated']))),
          since: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1952-01'))),
          until: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('3000-12'))),
          moves: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          recentGames: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(8)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
