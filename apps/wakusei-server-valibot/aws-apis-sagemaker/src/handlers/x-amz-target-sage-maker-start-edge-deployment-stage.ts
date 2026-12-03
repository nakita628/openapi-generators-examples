import { os } from '@orpc/server'
import { StartEdgeDeploymentStageRequestSchema } from '../components'

export const postXAmzTargetSageMakerStartEdgeDeploymentStage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
    description: 'Starts a stage in an edge deployment plan.',
    successDescription: 'Success',
  })
  .input(StartEdgeDeploymentStageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
