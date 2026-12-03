import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionConfirmSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=ConfirmSubscription',
    description:
      'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      Token: v.string(),
      AuthenticateOnUnsubscribe: v.optional(v.string()),
      Action: v.literal('ConfirmSubscription'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionConfirmSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=ConfirmSubscription',
    description:
      'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ConfirmSubscription'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
