import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the notification rule.'),
      ),
      TargetAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
        v.description('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
      ),
    }),
  )
  .output(UnsubscribeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
