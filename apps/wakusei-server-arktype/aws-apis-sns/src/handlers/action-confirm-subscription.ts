import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionConfirmSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=ConfirmSubscription',
    description:
      'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
    successDescription: 'Success',
  })
  .input(
    type({
      TopicArn: type('string'),
      Token: type('string'),
      'AuthenticateOnUnsubscribe?': type('string'),
      Action: type("'ConfirmSubscription'"),
      Version: type("'2010-03-31'"),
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
  .input(type({ Action: type("'ConfirmSubscription'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
