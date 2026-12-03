import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyticsEvents = os.getAnalyticsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsEvents = os.postAnalyticsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsFlush = os.postAnalyticsFlush.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsStatus = os.getAnalyticsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsRules = os.getAnalyticsRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyticsRules = os.postAnalyticsRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsRulesRuleName = os.getAnalyticsRulesRuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnalyticsRulesRuleName = os.putAnalyticsRulesRuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAnalyticsRulesRuleName = os.deleteAnalyticsRulesRuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
