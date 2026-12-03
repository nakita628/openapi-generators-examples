import { os } from '@orpc/server'
import {
  RemoveManagedScalingPolicyInputSchema,
  RemoveManagedScalingPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceRemoveManagedScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
    description: ' Removes a managed scaling policy from a specified EMR cluster. ',
    successDescription: 'Success',
  })
  .input(RemoveManagedScalingPolicyInputSchema)
  .output(RemoveManagedScalingPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
