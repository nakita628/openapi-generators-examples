import { os } from '@orpc/server'
import { PutMetricPolicyInputSchema, PutMetricPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901PutMetricPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
    description:
      'The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.',
    successDescription: 'Success',
  })
  .input(PutMetricPolicyInputSchema)
  .output(PutMetricPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
