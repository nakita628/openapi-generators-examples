import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure.output(v.array(LeagueObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLeaguesLeagueId: t.procedure
    .input(v.object({ league_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(LeagueObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatches: t.procedure
    .input(v.object({ league_id: v.pipe(v.number(), v.integer()) }))
    .output(MatchObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatchIds: t.procedure
    .input(v.object({ league_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdTeams: t.procedure
    .input(v.object({ league_id: v.pipe(v.number(), v.integer()) }))
    .output(TeamObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
