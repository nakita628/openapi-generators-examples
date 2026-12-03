import { os } from '@orpc/server'
import {
  DescribeScalingPlansRequestSchema,
  DescribeScalingPlansResponseSchema,
} from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    description: 'Describes one or more of your scaling plans.',
    successDescription: 'Success',
  })
  .input(DescribeScalingPlansRequestSchema)
  .output(DescribeScalingPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
