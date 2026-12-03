import { os } from '@orpc/server'
import * as z from 'zod'
import { AttributeValueSchema } from '../components'

export const getActionSubscribe = os
  .route({
    method: 'GET',
    path: '/#Action=Subscribe',
    description:
      '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TopicArn: z.string(),
      Protocol: z.string(),
      Endpoint: z.string().exactOptional(),
      Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
      ReturnSubscriptionArn: z.stringbool().exactOptional(),
      Action: z.literal('Subscribe'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSubscribe = os
  .route({
    method: 'POST',
    path: '/#Action=Subscribe',
    description:
      '<p>Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the <code>ConfirmSubscription</code> action to confirm the subscription.</p> <p>You call the <code>ConfirmSubscription</code> action with the token from the subscription response. Confirmation tokens are valid for three days.</p> <p>This action is throttled at 100 transactions per second (TPS).</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('Subscribe'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
