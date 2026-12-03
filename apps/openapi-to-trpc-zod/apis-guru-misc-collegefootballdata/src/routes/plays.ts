import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlaySchema } from '../components'

const t = initTRPC.create()

export const playsRouter = t.router({
  getPlays: t.procedure
    .input(
      z.object({
        seasonType: z.string().default('regular').exactOptional(),
        year: z.int().min(2001),
        week: z.int().min(1).max(16),
        team: z.string().exactOptional(),
        offense: z.string().exactOptional(),
        defense: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        offenseConference: z.string().exactOptional(),
        defenseConference: z.string().exactOptional(),
        playType: z.int().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
