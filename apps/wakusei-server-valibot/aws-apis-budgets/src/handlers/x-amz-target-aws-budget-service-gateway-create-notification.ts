import { os } from '@orpc/server'
import { CreateNotificationRequestSchema, CreateNotificationResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayCreateNotification = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
    description:
      'Creates a notification. You must create the budget before you create the associated notification.',
    successDescription: 'Success',
  })
  .input(CreateNotificationRequestSchema)
  .output(CreateNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
