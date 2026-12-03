import { os } from '@orpc/server'
import { CancelArchivalInputSchema, CancelArchivalOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630CancelArchival = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.CancelArchival',
    description:
      'Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(CancelArchivalInputSchema)
  .output(CancelArchivalOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
