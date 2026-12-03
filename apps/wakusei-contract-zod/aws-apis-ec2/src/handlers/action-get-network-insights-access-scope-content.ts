import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetNetworkInsightsAccessScopeContent =
  os.getActionGetNetworkInsightsAccessScopeContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetNetworkInsightsAccessScopeContent =
  os.postActionGetNetworkInsightsAccessScopeContent.handler(async ({ input }) => { throw new Error('Not implemented') })
