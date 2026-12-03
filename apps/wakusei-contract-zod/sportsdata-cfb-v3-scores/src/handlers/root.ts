import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatAreAnyGamesInProgress = os.getFormatAreAnyGamesInProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatCurrentSeason = os.getFormatCurrentSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatCurrentSeasonDetails = os.getFormatCurrentSeasonDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatCurrentSeasonType = os.getFormatCurrentSeasonType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatCurrentWeek = os.getFormatCurrentWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesSeason = os.getFormatGamesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesByDateDate = os.getFormatGamesByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesByWeekSeasonWeek = os.getFormatGamesByWeekSeasonWeek.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuredPlayers = os.getFormatInjuredPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatLeagueHierarchy = os.getFormatLeagueHierarchy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerPlayerid = os.getFormatPlayerPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayers = os.getFormatPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayersTeam = os.getFormatPlayersTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStadiums = os.getFormatStadiums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames =
  os.getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamGameStatsByWeekSeasonWeek =
  os.getFormatTeamGameStatsByWeekSeasonWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamSeasonStatsSeason = os.getFormatTeamSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeams = os.getFormatTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
