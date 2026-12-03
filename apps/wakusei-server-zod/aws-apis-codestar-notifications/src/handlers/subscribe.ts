import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        }),
      Target: z
        .object({
          TargetType: z
            .intersection(
              TargetTypeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
                }),
            )
            .exactOptional(),
          TargetAddress: z
            .intersection(
              TargetAddressSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
        }),
      ClientRequestToken: z
        .string()
        .regex(/^[\w:\/-]+$/)
        .min(1)
        .max(256)
        .meta({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        })
        .exactOptional(),
    }),
  )
  .output(SubscribeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
