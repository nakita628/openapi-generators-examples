import { os } from '@orpc/server'
import { UpdateScalingPlanRequestSchema, UpdateScalingPlanResponseSchema } from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    description:
      '<p>Updates the specified scaling plan.</p> <p>You cannot update a scaling plan if it is in the process of being created, updated, or deleted.</p>',
    successDescription: 'Success',
  })
  .input(UpdateScalingPlanRequestSchema)
  .output(UpdateScalingPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
