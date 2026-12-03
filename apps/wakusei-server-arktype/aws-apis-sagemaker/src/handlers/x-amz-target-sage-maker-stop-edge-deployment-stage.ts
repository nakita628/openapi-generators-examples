import { os } from '@orpc/server'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopEdgeDeploymentStage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
    description: 'Stops a stage in an edge deployment plan.',
    successDescription: 'Success',
  })
  .input(StopEdgeDeploymentStageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
