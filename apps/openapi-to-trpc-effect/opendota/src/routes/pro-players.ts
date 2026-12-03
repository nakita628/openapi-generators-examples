import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proPlayersRouter = t.router({
  getProPlayers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
