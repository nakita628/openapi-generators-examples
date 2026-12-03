import { os } from '@orpc/server'
import { RetrieveTapeArchiveInputSchema, RetrieveTapeArchiveOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630RetrieveTapeArchive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive',
    description:
      '<p>Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type.</p> <p>Once a tape is successfully retrieved to a gateway, it cannot be retrieved again to another gateway. You must archive the tape again before you can retrieve it to another gateway. This operation is only supported in the tape gateway type.</p>',
    successDescription: 'Success',
  })
  .input(RetrieveTapeArchiveInputSchema)
  .output(RetrieveTapeArchiveOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
