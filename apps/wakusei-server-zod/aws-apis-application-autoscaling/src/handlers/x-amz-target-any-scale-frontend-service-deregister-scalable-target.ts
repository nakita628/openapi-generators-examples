import { os } from '@orpc/server'
import {
  DeregisterScalableTargetRequestSchema,
  DeregisterScalableTargetResponseSchema,
} from '../components'

export const postXAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    description:
      '<p>Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DescribeScalableTargets.html">DescribeScalableTargets</a>. </p> <note> <p>Deregistering a scalable target deletes the scaling policies and the scheduled actions that are associated with it.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeregisterScalableTargetRequestSchema)
  .output(DeregisterScalableTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
