import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamMatchupSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(v.partial(v.object({ conference: v.string() })))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsFbs: t.procedure
    .input(v.partial(v.object({ year: v.pipe(v.number(), v.integer(), v.minValue(1869)) })))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMatchup: t.procedure
    .input(
      v.object({
        team1: v.string(),
        team2: v.string(),
        minYear: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1869))),
        maxYear: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1869))),
      }),
    )
    .output(TeamMatchupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
