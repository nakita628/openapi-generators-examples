import { os } from '@orpc/server'
import { GetMetricPolicyInputSchema, GetMetricPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901GetMetricPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
    description: 'Returns the metric policy for the specified container. ',
    successDescription: 'Success',
  })
  .input(GetMetricPolicyInputSchema)
  .output(GetMetricPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
