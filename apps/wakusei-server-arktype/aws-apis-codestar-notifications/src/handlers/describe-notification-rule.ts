import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeNotificationRuleResultSchema } from '../components'

export const postDescribeNotificationRule = os
  .route({
    method: 'POST',
    path: '/describeNotificationRule',
    description: 'Returns information about a specified notification rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      Arn: type('string')
        .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .describe('The Amazon Resource Name (ARN) of the notification rule.'),
    }),
  )
  .output(DescribeNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
