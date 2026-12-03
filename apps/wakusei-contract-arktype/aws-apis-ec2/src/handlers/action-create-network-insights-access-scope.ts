import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateNetworkInsightsAccessScope =
  os.getActionCreateNetworkInsightsAccessScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateNetworkInsightsAccessScope =
  os.postActionCreateNetworkInsightsAccessScope.handler(async ({ input }) => { throw new Error('Not implemented') })
