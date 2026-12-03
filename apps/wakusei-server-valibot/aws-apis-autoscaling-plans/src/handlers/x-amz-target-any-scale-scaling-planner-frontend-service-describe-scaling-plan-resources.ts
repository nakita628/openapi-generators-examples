import { os } from '@orpc/server'
import {
  DescribeScalingPlanResourcesRequestSchema,
  DescribeScalingPlanResourcesResponseSchema,
} from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    description: 'Describes the scalable resources in the specified scaling plan.',
    successDescription: 'Success',
  })
  .input(DescribeScalingPlanResourcesRequestSchema)
  .output(DescribeScalingPlanResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
