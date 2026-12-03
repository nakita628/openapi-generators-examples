import { os } from '@orpc/server'
import { DeleteEdgeDeploymentPlanRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteEdgeDeploymentPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
    description:
      'Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan.',
    successDescription: 'Success',
  })
  .input(DeleteEdgeDeploymentPlanRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
