import { os } from '@orpc/server'
import { ListVolumeInitiatorsInputSchema, ListVolumeInitiatorsOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListVolumeInitiators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
    description:
      'Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.',
    successDescription: 'Success',
  })
  .input(ListVolumeInitiatorsInputSchema)
  .output(ListVolumeInitiatorsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
