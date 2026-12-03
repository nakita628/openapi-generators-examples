import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetEndpointAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetEndpointAttributes',
    description:
      'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      EndpointArn: type('string'),
      Action: type("'GetEndpointAttributes'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetEndpointAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetEndpointAttributes',
    description:
      'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetEndpointAttributes'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
