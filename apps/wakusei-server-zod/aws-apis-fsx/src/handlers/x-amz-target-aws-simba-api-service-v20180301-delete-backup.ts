import { os } from '@orpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteBackup',
    description:
      "<p>Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone.</p> <p>The <code>DeleteBackup</code> call returns instantly. The backup won't show up in later <code>DescribeBackups</code> calls.</p> <important> <p>The data in a deleted backup is also deleted and can't be recovered by any means.</p> </important>",
    successDescription: 'Success',
  })
  .input(DeleteBackupRequestSchema)
  .output(DeleteBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
