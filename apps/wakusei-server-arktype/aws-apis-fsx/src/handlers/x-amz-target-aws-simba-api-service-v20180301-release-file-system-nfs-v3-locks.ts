import { os } from '@orpc/server'
import {
  ReleaseFileSystemNfsV3LocksRequestSchema,
  ReleaseFileSystemNfsV3LocksResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3Locks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks',
    description: 'Releases the file system lock from an Amazon FSx for OpenZFS file system.',
    successDescription: 'Success',
  })
  .input(ReleaseFileSystemNfsV3LocksRequestSchema)
  .output(ReleaseFileSystemNfsV3LocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
