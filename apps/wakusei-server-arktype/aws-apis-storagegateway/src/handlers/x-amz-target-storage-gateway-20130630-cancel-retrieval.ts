import { os } from '@orpc/server'
import { CancelRetrievalInputSchema, CancelRetrievalOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630CancelRetrieval = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
    description:
      'Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(CancelRetrievalInputSchema)
  .output(CancelRetrievalOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
