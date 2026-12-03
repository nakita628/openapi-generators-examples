import { os } from '@orpc/server'
import {
  CreateLogSubscriptionRequestSchema,
  CreateLogSubscriptionResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416CreateLogSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
    description:
      'Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(CreateLogSubscriptionRequestSchema)
  .output(CreateLogSubscriptionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
