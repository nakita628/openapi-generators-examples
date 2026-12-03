import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEndpoint',
    description:
      '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EndpointArn: z.string(),
      Action: z.literal('DeleteEndpoint'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEndpoint',
    description:
      '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteEndpoint'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
