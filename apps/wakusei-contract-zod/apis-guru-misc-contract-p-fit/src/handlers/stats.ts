import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatsUsage = os.getStatsUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsInboxId = os.getStatsInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsInboxIdAutomationBlockers = os.getStatsInboxIdAutomationBlockers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStatsInboxIdBlueDots = os.postStatsInboxIdBlueDots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsInboxIdEvaluatedVersions = os.getStatsInboxIdEvaluatedVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatsInboxIdProcessing = os.getStatsInboxIdProcessing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatsInboxIdVolume = os.getStatsInboxIdVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsScopeAccuracy = os.getStatsScopeAccuracy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsScopeStp = os.getStatsScopeStp.handler(async ({ input }) => { throw new Error('Not implemented') })
