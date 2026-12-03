import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLeagues = os.getLeagues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueIdOrSlug = os.getLeaguesLeagueIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueIdOrSlugMatches = os.getLeaguesLeagueIdOrSlugMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLeaguesLeagueIdOrSlugMatchesPast = os.getLeaguesLeagueIdOrSlugMatchesPast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLeaguesLeagueIdOrSlugMatchesRunning =
  os.getLeaguesLeagueIdOrSlugMatchesRunning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueIdOrSlugMatchesUpcoming =
  os.getLeaguesLeagueIdOrSlugMatchesUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueIdOrSlugSeries = os.getLeaguesLeagueIdOrSlugSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLeaguesLeagueIdOrSlugTournaments = os.getLeaguesLeagueIdOrSlugTournaments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
