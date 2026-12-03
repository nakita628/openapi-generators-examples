import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

const t = initTRPC.create()

export const draftRouter = t.router({
  getDraftPicks: t.procedure
    .input(
      z.object({
        year: z.int().exactOptional(),
        nflTeam: z.string().exactOptional(),
        college: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
      }),
    )
    .output(z.array(DraftPickSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftPositions: t.procedure.output(z.array(DraftPositionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDraftTeams: t.procedure.output(z.array(DraftTeamSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
