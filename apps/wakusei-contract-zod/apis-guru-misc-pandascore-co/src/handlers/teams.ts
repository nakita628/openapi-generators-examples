import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdOrSlug = os.getTeamsTeamIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdOrSlugLeagues = os.getTeamsTeamIdOrSlugLeagues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdOrSlugMatches = os.getTeamsTeamIdOrSlugMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdOrSlugSeries = os.getTeamsTeamIdOrSlugSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdOrSlugTournaments = os.getTeamsTeamIdOrSlugTournaments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
