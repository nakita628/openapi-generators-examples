import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteNotificationRuleResultSchema } from '../components'

export const postDeleteNotificationRule = os
  .route({
    method: 'POST',
    path: '/deleteNotificationRule',
    description: 'Deletes a notification rule for a resource.',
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
        v.description(
          'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
        ),
      ),
    }),
  )
  .output(DeleteNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
