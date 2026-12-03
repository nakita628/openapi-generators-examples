import { os } from '@orpc/server'
import {
  DescribeEdgeDeploymentPlanRequestSchema,
  DescribeEdgeDeploymentPlanResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeEdgeDeploymentPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
    description: 'Describes an edge deployment plan with deployment status per stage.',
    successDescription: 'Success',
  })
  .input(DescribeEdgeDeploymentPlanRequestSchema)
  .output(DescribeEdgeDeploymentPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
