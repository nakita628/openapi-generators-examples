import { os } from '@orpc/server'
import {
  RestoreVolumeFromSnapshotRequestSchema,
  RestoreVolumeFromSnapshotResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot',
    description:
      'Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot.',
    successDescription: 'Success',
  })
  .input(RestoreVolumeFromSnapshotRequestSchema)
  .output(RestoreVolumeFromSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
