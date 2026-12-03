import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamCreditUsage = os.getTeamCreditUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamCreditUsageHistorical = os.getTeamCreditUsageHistorical.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamTokenUsage = os.getTeamTokenUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamTokenUsageHistorical = os.getTeamTokenUsageHistorical.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamQueueStatus = os.getTeamQueueStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamActivity = os.getTeamActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamThreatProtection = os.getTeamThreatProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamThreatProtection = os.putTeamThreatProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
