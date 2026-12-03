import { os } from '@orpc/server'
import { CreateTapePoolInputSchema, CreateTapePoolOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630CreateTapePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.CreateTapePool',
    description:
      'Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool.',
    successDescription: 'Success',
  })
  .input(CreateTapePoolInputSchema)
  .output(CreateTapePoolOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
