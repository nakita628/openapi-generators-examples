import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetIdentityFeedbackForwardingEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=SetIdentityFeedbackForwardingEnabled',
    description:
      '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identity: type('string'),
      ForwardingEnabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'SetIdentityFeedbackForwardingEnabled'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetIdentityFeedbackForwardingEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=SetIdentityFeedbackForwardingEnabled',
    description:
      '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'SetIdentityFeedbackForwardingEnabled'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
