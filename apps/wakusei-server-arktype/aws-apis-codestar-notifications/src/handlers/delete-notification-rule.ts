import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteNotificationRuleResultSchema } from '../components'

export const postDeleteNotificationRule = os
  .route({
    method: 'POST',
    path: '/deleteNotificationRule',
    description: 'Deletes a notification rule for a resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
    }),
  )
  .output(DeleteNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
