import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatDfsSlatesByDateDate = os.getFormatDfsSlatesByDateDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatInjuredPlayers = os.getFormatInjuredPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByDateDate =
  os.getFormatPlayerGameProjectionStatsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid =
  os.getFormatPlayerGameProjectionStatsByPlayerDatePlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatStartingGoaltendersByDateDate =
  os.getFormatStartingGoaltendersByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
