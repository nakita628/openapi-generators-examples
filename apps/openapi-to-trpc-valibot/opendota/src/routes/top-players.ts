import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const topPlayersRouter = t.router({
  getTopPlayers: t.procedure
    .input(v.partial(v.object({ turbo: v.pipe(v.number(), v.integer()) })))
    .output(v.array(PlayerObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
