import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeNotificationRuleResultSchema } from '../components'

export const postDescribeNotificationRule = os
  .route({
    method: 'POST',
    path: '/describeNotificationRule',
    description: 'Returns information about a specified notification rule.',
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
    }),
  )
  .output(DescribeNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
