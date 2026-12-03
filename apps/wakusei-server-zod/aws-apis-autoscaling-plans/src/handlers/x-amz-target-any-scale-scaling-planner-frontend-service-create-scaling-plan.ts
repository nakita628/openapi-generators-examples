import { os } from '@orpc/server'
import { CreateScalingPlanRequestSchema, CreateScalingPlanResponseSchema } from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    description: 'Creates a scaling plan. ',
    successDescription: 'Success',
  })
  .input(CreateScalingPlanRequestSchema)
  .output(CreateScalingPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
