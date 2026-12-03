import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTournaments = os.getTournaments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsPast = os.getTournamentsPast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsRunning = os.getTournamentsRunning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsUpcoming = os.getTournamentsUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlug = os.getTournamentsTournamentIdOrSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTournamentsTournamentIdOrSlugBrackets =
  os.getTournamentsTournamentIdOrSlugBrackets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlugMatches =
  os.getTournamentsTournamentIdOrSlugMatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlugPlayers =
  os.getTournamentsTournamentIdOrSlugPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlugRosters =
  os.getTournamentsTournamentIdOrSlugRosters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlugStandings =
  os.getTournamentsTournamentIdOrSlugStandings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTournamentsTournamentIdOrSlugTeams =
  os.getTournamentsTournamentIdOrSlugTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
