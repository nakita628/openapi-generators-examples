import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkInsightsAccessScope =
  os.getActionDeleteNetworkInsightsAccessScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteNetworkInsightsAccessScope =
  os.postActionDeleteNetworkInsightsAccessScope.handler(async ({ input }) => { throw new Error('Not implemented') })
