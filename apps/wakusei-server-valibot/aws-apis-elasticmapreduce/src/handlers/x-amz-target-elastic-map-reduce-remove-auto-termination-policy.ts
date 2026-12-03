import { os } from '@orpc/server'
import {
  RemoveAutoTerminationPolicyInputSchema,
  RemoveAutoTerminationPolicyOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
    description: 'Removes an auto-termination policy from an Amazon EMR cluster.',
    successDescription: 'Success',
  })
  .input(RemoveAutoTerminationPolicyInputSchema)
  .output(RemoveAutoTerminationPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
