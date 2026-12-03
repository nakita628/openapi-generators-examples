import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics =
  os.postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
