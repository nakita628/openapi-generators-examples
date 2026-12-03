import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamListSchema, TeamMetricListSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(TeamListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(z.object({ team_id: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMetrics: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        idle_threshold: z
          .int()
          .default(1800)
          .meta({ examples: [1800] })
          .exactOptional(),
      }),
    )
    .output(TeamMetricListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
