import { os } from '@orpc/server'
import {
  GetManagedScalingPolicyInputSchema,
  GetManagedScalingPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceGetManagedScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
    description: 'Fetches the attached managed scaling policy for an Amazon EMR cluster. ',
    successDescription: 'Success',
  })
  .input(GetManagedScalingPolicyInputSchema)
  .output(GetManagedScalingPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
