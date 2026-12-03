import { os } from '@orpc/server'
import {
  GetAutoTerminationPolicyInputSchema,
  GetAutoTerminationPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceGetAutoTerminationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
    description: 'Returns the auto-termination policy for an Amazon EMR cluster.',
    successDescription: 'Success',
  })
  .input(GetAutoTerminationPolicyInputSchema)
  .output(GetAutoTerminationPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
