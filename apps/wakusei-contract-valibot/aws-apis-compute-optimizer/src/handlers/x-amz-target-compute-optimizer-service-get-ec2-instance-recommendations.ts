import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations =
  os.postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
