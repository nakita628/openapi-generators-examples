import { os } from '@orpc/server'
import { DeleteMetricPolicyInputSchema, DeleteMetricPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901DeleteMetricPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
    description:
      "Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch.",
    successDescription: 'Success',
  })
  .input(DeleteMetricPolicyInputSchema)
  .output(DeleteMetricPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
