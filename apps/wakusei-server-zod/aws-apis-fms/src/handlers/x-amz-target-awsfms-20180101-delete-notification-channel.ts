import { os } from '@orpc/server'
import { DeleteNotificationChannelRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DeleteNotificationChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
    description:
      'Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
    successDescription: 'Success',
  })
  .input(DeleteNotificationChannelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
