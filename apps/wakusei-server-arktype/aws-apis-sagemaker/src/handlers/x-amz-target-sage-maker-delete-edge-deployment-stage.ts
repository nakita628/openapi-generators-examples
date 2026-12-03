import { os } from '@orpc/server'
import { DeleteEdgeDeploymentStageRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteEdgeDeploymentStage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
    description:
      'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
    successDescription: 'Success',
  })
  .input(DeleteEdgeDeploymentStageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
