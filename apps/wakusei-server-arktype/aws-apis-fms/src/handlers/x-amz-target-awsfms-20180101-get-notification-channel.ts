import { os } from '@orpc/server'
import {
  GetNotificationChannelRequestSchema,
  GetNotificationChannelResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101GetNotificationChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
    description:
      'Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
    successDescription: 'Success',
  })
  .input(GetNotificationChannelRequestSchema)
  .output(GetNotificationChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
