import { os } from '@orpc/server'
import {
  SendTestEventNotificationRequestSchema,
  SendTestEventNotificationResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    description:
      ' The <code>SendTestEventNotification</code> operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. ',
    successDescription: 'Success',
  })
  .input(SendTestEventNotificationRequestSchema)
  .output(SendTestEventNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
