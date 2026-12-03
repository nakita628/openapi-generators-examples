import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetIdentityHeadersInNotificationsEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=SetIdentityHeadersInNotificationsEnabled',
    description:
      '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identity: z.string(),
      NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
      Enabled: z.stringbool(),
      Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetIdentityHeadersInNotificationsEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=SetIdentityHeadersInNotificationsEnabled',
    description:
      '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
