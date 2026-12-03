import { os } from '@orpc/server'
import { DeleteFileCacheRequestSchema, DeleteFileCacheResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteFileCache',
    description:
      '<p>Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone.</p> <p>The <code>DeleteFileCache</code> operation returns while the cache has the <code>DELETING</code> status. You can check the cache deletion status by calling the <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileCaches.html">DescribeFileCaches</a> operation, which returns a list of caches in your account. If you pass the cache ID for a deleted cache, the <code>DescribeFileCaches</code> operation returns a <code>FileCacheNotFound</code> error.</p> <important> <p>The data in a deleted cache is also deleted and can\'t be recovered by any means.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteFileCacheRequestSchema)
  .output(DeleteFileCacheResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
