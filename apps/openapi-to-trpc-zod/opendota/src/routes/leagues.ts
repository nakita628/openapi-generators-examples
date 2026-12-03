import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure.output(z.array(LeagueObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLeaguesLeagueId: t.procedure
    .input(z.object({ league_id: z.int() }))
    .output(z.array(LeagueObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatches: t.procedure
    .input(z.object({ league_id: z.int() }))
    .output(MatchObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatchIds: t.procedure
    .input(z.object({ league_id: z.int() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdTeams: t.procedure
    .input(z.object({ league_id: z.int() }))
    .output(TeamObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
