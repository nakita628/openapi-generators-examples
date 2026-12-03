import { os } from '@orpc/server'
import { UpdateFileCacheRequestSchema, UpdateFileCacheResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateFileCache',
    description:
      'Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request.',
    successDescription: 'Success',
  })
  .input(UpdateFileCacheRequestSchema)
  .output(UpdateFileCacheResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
