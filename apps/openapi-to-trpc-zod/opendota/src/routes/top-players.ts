import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayerObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const topPlayersRouter = t.router({
  getTopPlayers: t.procedure
    .input(z.object({ turbo: z.int().exactOptional() }))
    .output(z.array(PlayerObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
