import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatAreAnyGamesInProgress = os.getFormatAreAnyGamesInProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatBoxScoreGameid = os.getFormatBoxScoreGameid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoresDate = os.getFormatBoxScoresDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatBoxScoresDeltaDateMinutes = os.getFormatBoxScoresDeltaDateMinutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatCurrentSeason = os.getFormatCurrentSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesSeason = os.getFormatGamesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatGamesByDateDate = os.getFormatGamesByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatInjuredPlayers = os.getFormatInjuredPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatLeagueHierarchy = os.getFormatLeagueHierarchy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerPlayerid = os.getFormatPlayerPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByDateDate =
  os.getFormatPlayerGameProjectionStatsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid =
  os.getFormatPlayerGameProjectionStatsByPlayerDatePlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsByDateDate = os.getFormatPlayerGameStatsByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerGameStatsByPlayerDatePlayerid =
  os.getFormatPlayerGameStatsByPlayerDatePlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames =
  os.getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonStatsSeason = os.getFormatPlayerSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerSeasonStatsByPlayerSeasonPlayerid =
  os.getFormatPlayerSeasonStatsByPlayerSeasonPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonStatsByTeamSeasonTeam =
  os.getFormatPlayerSeasonStatsByTeamSeasonTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayers = os.getFormatPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayersTeam = os.getFormatPlayersTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStadiums = os.getFormatStadiums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamGameStatsByDateDate = os.getFormatTeamGameStatsByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames =
  os.getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTeamSeasonStatsSeason = os.getFormatTeamSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTournamentSeason = os.getFormatTournamentSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatTeams = os.getFormatTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
