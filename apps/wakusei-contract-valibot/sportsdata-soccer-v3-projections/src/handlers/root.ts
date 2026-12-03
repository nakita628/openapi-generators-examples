import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatDfsSlatesByDateDate = os.getFormatDfsSlatesByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuredPlayersCompetition = os.getFormatInjuredPlayersCompetition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate =
  os.getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByDateDate =
  os.getFormatPlayerGameProjectionStatsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid =
  os.getFormatPlayerGameProjectionStatsByPlayerDatePlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatUpcomingDfsSlatesByCompetitionCompetitionId =
  os.getFormatUpcomingDfsSlatesByCompetitionCompetitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
