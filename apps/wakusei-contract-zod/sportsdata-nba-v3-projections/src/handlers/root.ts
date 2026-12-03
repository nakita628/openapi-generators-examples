import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatDepthCharts = os.getFormatDepthCharts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatDfsSlatesByDateDate = os.getFormatDfsSlatesByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuredPlayers = os.getFormatInjuredPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByDateDate =
  os.getFormatPlayerGameProjectionStatsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid =
  os.getFormatPlayerGameProjectionStatsByPlayerDatePlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonProjectionStatsSeason =
  os.getFormatPlayerSeasonProjectionStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid =
  os.getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam =
  os.getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStartingLineupsByDateDate = os.getFormatStartingLineupsByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
