import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations =
  os.postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
