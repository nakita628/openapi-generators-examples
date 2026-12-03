import { os } from '@orpc/server'
import { DeleteClusterRequestSchema, DeleteClusterResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceDeleteCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.DeleteCluster',
    description:
      'Deletes the specified AWS CloudHSM cluster. Before you can delete a cluster, you must delete all HSMs in the cluster. To see if the cluster contains any HSMs, use <a>DescribeClusters</a>. To delete an HSM, use <a>DeleteHsm</a>.',
    successDescription: 'Success',
  })
  .input(DeleteClusterRequestSchema)
  .output(DeleteClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
