import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionSetEndpointAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetEndpointAttributes',
    description:
      'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EndpointArn: v.string(),
      Attributes: v.record(v.string(), StringSchema),
      Action: v.literal('SetEndpointAttributes'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetEndpointAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=SetEndpointAttributes',
    description:
      'Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. ',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('SetEndpointAttributes'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
