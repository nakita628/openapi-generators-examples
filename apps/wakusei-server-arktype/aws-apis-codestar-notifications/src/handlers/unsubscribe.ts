import { os } from '@orpc/server'
import { type } from 'arktype'
import { UnsubscribeResultSchema } from '../components'

export const postUnsubscribe = os
  .route({
    method: 'POST',
    path: '/unsubscribe',
    description:
      'Removes an association between a notification rule and an Chatbot topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      TargetAddress: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
    }),
  )
  .output(UnsubscribeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
