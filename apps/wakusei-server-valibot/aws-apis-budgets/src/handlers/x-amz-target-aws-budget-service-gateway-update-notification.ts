import { os } from '@orpc/server'
import { UpdateNotificationRequestSchema, UpdateNotificationResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayUpdateNotification = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
    description: 'Updates a notification.',
    successDescription: 'Success',
  })
  .input(UpdateNotificationRequestSchema)
  .output(UpdateNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
