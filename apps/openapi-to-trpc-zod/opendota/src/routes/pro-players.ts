import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proPlayersRouter = t.router({
  getProPlayers: t.procedure.output(z.array(PlayerObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
