import { os } from '@orpc/server'
import { CreateEdgeDeploymentStageRequestSchema } from '../components'

export const postXAmzTargetSageMakerCreateEdgeDeploymentStage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
    description: 'Creates a new stage in an existing edge deployment plan.',
    successDescription: 'Success',
  })
  .input(CreateEdgeDeploymentStageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
