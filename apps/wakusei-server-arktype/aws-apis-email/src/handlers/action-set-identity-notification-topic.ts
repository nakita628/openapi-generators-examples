import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetIdentityNotificationTopic = os
  .route({
    method: 'GET',
    path: '/#Action=SetIdentityNotificationTopic',
    description:
      '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identity: type('string'),
      NotificationType: type("'Bounce' | 'Complaint' | 'Delivery'"),
      'SnsTopic?': type('string'),
      Action: type("'SetIdentityNotificationTopic'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetIdentityNotificationTopic = os
  .route({
    method: 'POST',
    path: '/#Action=SetIdentityNotificationTopic',
    description:
      '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetIdentityNotificationTopic'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
