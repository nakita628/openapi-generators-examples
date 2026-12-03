import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscribeResultSchema, TargetAddressSchema, TargetTypeSchema } from '../components'

export const postSubscribe = os
  .route({
    method: 'POST',
    path: '/subscribe',
    description:
      'Creates an association between a notification rule and an Chatbot topic or Chatbot client so that the associated target can receive notifications when the events described in the rule are triggered.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe(
          'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        ),
      Target: type({
        'TargetType?': type(TargetTypeSchema).and(
          type('unknown').describe(
            '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
          ),
        ),
        'TargetAddress?': type(TargetAddressSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
          ),
        ),
      }).describe(
        'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w:\/-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
    }),
  )
  .output(SubscribeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
