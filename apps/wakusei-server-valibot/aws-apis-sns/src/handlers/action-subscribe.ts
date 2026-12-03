import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TopicArn: v.string(),
      Protocol: v.string(),
      Endpoint: v.optional(v.string()),
      Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
      ReturnSubscriptionArn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('Subscribe'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('Subscribe'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
