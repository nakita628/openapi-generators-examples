import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const topPlayersRouter = t.router({
  getTopPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ turbo: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
