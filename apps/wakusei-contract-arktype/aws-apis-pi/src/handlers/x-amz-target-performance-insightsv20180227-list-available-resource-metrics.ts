import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics =
  os.postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetrics.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
