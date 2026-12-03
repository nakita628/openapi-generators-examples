import { os } from '@orpc/server'
import {
  PutManagedScalingPolicyInputSchema,
  PutManagedScalingPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReducePutManagedScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
    description:
      'Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
    successDescription: 'Success',
  })
  .input(PutManagedScalingPolicyInputSchema)
  .output(PutManagedScalingPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
