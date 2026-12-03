import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScoreboardGameSchema } from '../components'

const t = initTRPC.create()

export const scoreboardRouter = t.router({
  getScoreboard: t.procedure
    .input(
      z.object({
        classification: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScoreboardGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
