import { os } from '@orpc/server'
import {
  RemoveAutoScalingPolicyInputSchema,
  RemoveAutoScalingPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceRemoveAutoScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
    description:
      'Removes an automatic scaling policy from a specified instance group within an EMR cluster.',
    successDescription: 'Success',
  })
  .input(RemoveAutoScalingPolicyInputSchema)
  .output(RemoveAutoScalingPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
