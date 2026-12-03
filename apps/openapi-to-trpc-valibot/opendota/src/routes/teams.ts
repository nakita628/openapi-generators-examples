import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TeamHeroesResponseSchema,
  TeamMatchObjectResponseSchema,
  TeamObjectResponseSchema,
  TeamPlayersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(v.array(TeamObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(v.object({ team_id: v.pipe(v.number(), v.integer()) }))
    .output(TeamObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMatches: t.procedure
    .input(v.object({ team_id: v.pipe(v.number(), v.integer()) }))
    .output(TeamMatchObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPlayers: t.procedure
    .input(v.object({ team_id: v.pipe(v.number(), v.integer()) }))
    .output(TeamPlayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdHeroes: t.procedure
    .input(v.object({ team_id: v.pipe(v.number(), v.integer()) }))
    .output(TeamHeroesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
