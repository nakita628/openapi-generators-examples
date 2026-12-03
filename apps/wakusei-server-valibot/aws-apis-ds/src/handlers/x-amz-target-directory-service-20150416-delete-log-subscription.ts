import { os } from '@orpc/server'
import {
  DeleteLogSubscriptionRequestSchema,
  DeleteLogSubscriptionResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DeleteLogSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
    description: 'Deletes the specified log subscription.',
    successDescription: 'Success',
  })
  .input(DeleteLogSubscriptionRequestSchema)
  .output(DeleteLogSubscriptionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
