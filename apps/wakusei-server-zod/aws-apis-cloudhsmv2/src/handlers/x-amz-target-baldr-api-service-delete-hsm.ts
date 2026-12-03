import { os } from '@orpc/server'
import { DeleteHsmRequestSchema, DeleteHsmResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceDeleteHsm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.DeleteHsm',
    description:
      "Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use <a>DescribeClusters</a>.",
    successDescription: 'Success',
  })
  .input(DeleteHsmRequestSchema)
  .output(DeleteHsmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
