import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      TargetAddress: z
        .string()
        .min(1)
        .max(320)
        .meta({
          description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
        }),
    }),
  )
  .output(UnsubscribeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
