import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteNotificationRuleResultSchema } from '../components'

export const postDeleteNotificationRule = os
  .route({
    method: 'POST',
    path: '/deleteNotificationRule',
    description: 'Deletes a notification rule for a resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
        }),
    }),
  )
  .output(DeleteNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
