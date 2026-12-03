import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proPlayersRouter = t.router({
  getProPlayers: t.procedure.output(v.array(PlayerObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
