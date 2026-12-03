import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      EndpointArn: z.string(),
      Attributes: z.record(z.string(), StringSchema),
      Action: z.literal('SetEndpointAttributes'),
      Version: z.literal('2010-03-31'),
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
  .input(z.object({ Action: z.literal('SetEndpointAttributes'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
