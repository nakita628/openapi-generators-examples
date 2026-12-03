import { os } from '@orpc/server'
import { PutAutoScalingPolicyInputSchema, PutAutoScalingPolicyOutputSchema } from '../components'

export const postXAmzTargetElasticMapReducePutAutoScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
    description:
      'Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric.',
    successDescription: 'Success',
  })
  .input(PutAutoScalingPolicyInputSchema)
  .output(PutAutoScalingPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
