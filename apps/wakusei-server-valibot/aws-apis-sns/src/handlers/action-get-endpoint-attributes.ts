import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetEndpointAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetEndpointAttributes',
    description:
      'Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EndpointArn: v.string(),
      Action: v.literal('GetEndpointAttributes'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('GetEndpointAttributes'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
