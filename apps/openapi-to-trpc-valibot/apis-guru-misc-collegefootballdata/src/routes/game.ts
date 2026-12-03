import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BoxScoreSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameBoxAdvanced: t.procedure
    .input(v.object({ gameId: v.pipe(v.number(), v.integer()) }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
