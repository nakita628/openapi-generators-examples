import { os } from '@orpc/server'
import { DeleteSubscriptionFilterRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteSubscriptionFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
    description: 'Deletes the specified subscription filter.',
    successDescription: 'Success',
  })
  .input(DeleteSubscriptionFilterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
