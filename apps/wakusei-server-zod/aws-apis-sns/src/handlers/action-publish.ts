import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageAttributeValueSchema } from '../components'

export const getActionPublish = os
  .route({
    method: 'GET',
    path: '/#Action=Publish',
    description:
      '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TopicArn: z.string().exactOptional(),
      TargetArn: z.string().exactOptional(),
      PhoneNumber: z.string().exactOptional(),
      Message: z.string(),
      Subject: z.string().exactOptional(),
      MessageStructure: z.string().exactOptional(),
      MessageAttributes: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
      MessageDeduplicationId: z.string().exactOptional(),
      MessageGroupId: z.string().exactOptional(),
      Action: z.literal('Publish'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPublish = os
  .route({
    method: 'POST',
    path: '/#Action=Publish',
    description:
      '<p>Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the <code>TargetArn</code>).</p> <p>If you send a message to a topic, Amazon SNS delivers the message to each endpoint that is subscribed to the topic. The format of the message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the message is saved and Amazon SNS immediately delivers it to subscribers.</p> <p>To use the <code>Publish</code> action for publishing a message to a mobile endpoint, such as an app on a Kindle device or mobile phone, you must specify the EndpointArn for the TargetArn parameter. The EndpointArn is returned when making a call with the <code>CreatePlatformEndpoint</code> action. </p> <p>For more information about formatting messages, see <a href="https://docs.aws.amazon.com/sns/latest/dg/mobile-push-send-custommessage.html">Send Custom Platform-Specific Payloads in Messages to Mobile Devices</a>. </p> <important> <p>You can publish messages only to topics and endpoints in the same Amazon Web Services Region.</p> </important>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('Publish'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
