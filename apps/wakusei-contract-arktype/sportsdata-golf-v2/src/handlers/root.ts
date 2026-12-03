import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatCurrentSeason = os.getFormatCurrentSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatDfsSlatesByTournamentTournamentid =
  os.getFormatDfsSlatesByTournamentTournamentid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatInjuries = os.getFormatInjuries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatInjuriesByHistorical = os.getFormatInjuriesByHistorical.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatLeaderboardTournamentid = os.getFormatLeaderboardTournamentid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatNews = os.getFormatNews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatNewsByDateDate = os.getFormatNewsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatNewsByPlayerIDPlayerid = os.getFormatNewsByPlayerIDPlayerid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerPlayerid = os.getFormatPlayerPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonStatsSeason = os.getFormatPlayerSeasonStatsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerTournamentProjectionStatsTournamentid =
  os.getFormatPlayerTournamentProjectionStatsTournamentid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid =
  os.getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayers = os.getFormatPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTournaments = os.getFormatTournaments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatTournamentsSeason = os.getFormatTournamentsSeason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
