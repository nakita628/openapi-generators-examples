import { os } from '@orpc/server'
import { UpdateSnapshotRequestSchema, UpdateSnapshotResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateSnapshot',
    description: 'Updates the name of an Amazon FSx for OpenZFS snapshot.',
    successDescription: 'Success',
  })
  .input(UpdateSnapshotRequestSchema)
  .output(UpdateSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
