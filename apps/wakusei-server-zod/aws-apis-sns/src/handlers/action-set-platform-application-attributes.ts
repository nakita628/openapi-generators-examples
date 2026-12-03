import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionSetPlatformApplicationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetPlatformApplicationAttributes',
    description:
      'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PlatformApplicationArn: z.string(),
      Attributes: z.record(z.string(), StringSchema),
      Action: z.literal('SetPlatformApplicationAttributes'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetPlatformApplicationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=SetPlatformApplicationAttributes',
    description:
      'Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. For information on configuring attributes for message delivery status, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html">Using Amazon SNS Application Attributes for Message Delivery Status</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('SetPlatformApplicationAttributes'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
