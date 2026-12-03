import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GameLinesSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure
    .input(
      z.object({
        gameId: z.int().exactOptional(),
        year: z.int().min(2013).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(GameLinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
