import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScoreboardGameSchema } from '../components'

const t = initTRPC.create()

export const scoreboardRouter = t.router({
  getScoreboard: t.procedure
    .input(v.partial(v.object({ classification: v.string(), conference: v.string() })))
    .output(v.array(ScoreboardGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
