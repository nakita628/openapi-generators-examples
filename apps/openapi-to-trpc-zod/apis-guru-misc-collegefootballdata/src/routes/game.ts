import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BoxScoreSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameBoxAdvanced: t.procedure
    .input(z.object({ gameId: z.int() }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
