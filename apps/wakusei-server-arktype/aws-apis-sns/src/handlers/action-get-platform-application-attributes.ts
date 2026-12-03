import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetPlatformApplicationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetPlatformApplicationAttributes',
    description:
      'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      PlatformApplicationArn: type('string'),
      Action: type("'GetPlatformApplicationAttributes'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetPlatformApplicationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetPlatformApplicationAttributes',
    description:
      'Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'GetPlatformApplicationAttributes'"), Version: type("'2010-03-31'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
