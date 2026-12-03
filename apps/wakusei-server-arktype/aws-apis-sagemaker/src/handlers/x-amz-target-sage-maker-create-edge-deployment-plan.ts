import { os } from '@orpc/server'
import {
  CreateEdgeDeploymentPlanRequestSchema,
  CreateEdgeDeploymentPlanResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateEdgeDeploymentPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
    description:
      'Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices.',
    successDescription: 'Success',
  })
  .input(CreateEdgeDeploymentPlanRequestSchema)
  .output(CreateEdgeDeploymentPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
