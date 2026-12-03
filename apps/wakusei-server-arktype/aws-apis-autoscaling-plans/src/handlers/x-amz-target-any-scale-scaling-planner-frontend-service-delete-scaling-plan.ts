import { os } from '@orpc/server'
import { DeleteScalingPlanRequestSchema, DeleteScalingPlanResponseSchema } from '../components'

export const postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    description:
      '<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>',
    successDescription: 'Success',
  })
  .input(DeleteScalingPlanRequestSchema)
  .output(DeleteScalingPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
