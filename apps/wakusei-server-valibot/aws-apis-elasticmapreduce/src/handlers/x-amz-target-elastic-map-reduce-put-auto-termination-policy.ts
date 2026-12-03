import { os } from '@orpc/server'
import {
  PutAutoTerminationPolicyInputSchema,
  PutAutoTerminationPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReducePutAutoTerminationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
    description:
      '<note> <p>Auto-termination is supported in Amazon EMR versions 5.30.0 and 6.1.0 and later. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-auto-termination-policy.html">Using an auto-termination policy</a>.</p> </note> <p>Creates or updates an auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.</p>',
    successDescription: 'Success',
  })
  .input(PutAutoTerminationPolicyInputSchema)
  .output(PutAutoTerminationPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
