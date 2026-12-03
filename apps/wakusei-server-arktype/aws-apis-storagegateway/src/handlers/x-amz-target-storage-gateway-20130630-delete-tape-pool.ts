import { os } from '@orpc/server'
import { DeleteTapePoolInputSchema, DeleteTapePoolOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DeleteTapePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
    description:
      'Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool.',
    successDescription: 'Success',
  })
  .input(DeleteTapePoolInputSchema)
  .output(DeleteTapePoolOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
