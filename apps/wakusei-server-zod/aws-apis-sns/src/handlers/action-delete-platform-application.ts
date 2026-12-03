import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeletePlatformApplication = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlatformApplication',
    description:
      'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PlatformApplicationArn: z.string(),
      Action: z.literal('DeletePlatformApplication'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePlatformApplication = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePlatformApplication',
    description:
      'Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeletePlatformApplication'), Version: z.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
