import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamListSchema, TeamMetricListSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(TeamListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(v.object({ team_id: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMetrics: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        idle_threshold: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1800),
          v.metadata({ examples: [1800] }),
        ),
      }),
    )
    .output(TeamMetricListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
