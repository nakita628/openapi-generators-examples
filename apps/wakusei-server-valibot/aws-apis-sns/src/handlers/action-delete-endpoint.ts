import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEndpoint',
    description:
      '<p>Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/SNSMobilePush.html">Using Amazon SNS Mobile Push Notifications</a>. </p> <p>When you delete an endpoint that is also subscribed to a topic, then you must also unsubscribe the endpoint from the topic.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EndpointArn: v.string(),
      Action: v.literal('DeleteEndpoint'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('DeleteEndpoint'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
