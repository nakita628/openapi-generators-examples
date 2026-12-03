import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLeagues = os.getLeagues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueId = os.getLeaguesLeagueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaguesLeagueIdMatches = os.getLeaguesLeagueIdMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLeaguesLeagueIdMatchIds = os.getLeaguesLeagueIdMatchIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLeaguesLeagueIdTeams = os.getLeaguesLeagueIdTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
