import { os } from '@orpc/server'
import {
  RetrieveTapeRecoveryPointInputSchema,
  RetrieveTapeRecoveryPointOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
    description:
      '<p>Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type.</p> <p>A recovery point is a point in time view of a virtual tape at which all the data on the tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway.</p> <note> <p>The virtual tape can be retrieved to only one gateway. The retrieved tape is read-only. The virtual tape can be retrieved to only a tape gateway. There is no charge for retrieving recovery points.</p> </note>',
    successDescription: 'Success',
  })
  .input(RetrieveTapeRecoveryPointInputSchema)
  .output(RetrieveTapeRecoveryPointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
