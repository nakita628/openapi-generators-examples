import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamMatchupSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(z.object({ conference: z.string().exactOptional() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsFbs: t.procedure
    .input(z.object({ year: z.int().min(1869).exactOptional() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMatchup: t.procedure
    .input(
      z.object({
        team1: z.string(),
        team2: z.string(),
        minYear: z.int().min(1869).exactOptional(),
        maxYear: z.int().min(1869).exactOptional(),
      }),
    )
    .output(TeamMatchupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
