import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeNotificationRuleResultSchema } from '../components'

export const postDescribeNotificationRule = os
  .route({
    method: 'POST',
    path: '/describeNotificationRule',
    description: 'Returns information about a specified notification rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Arn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
        .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
    }),
  )
  .output(DescribeNotificationRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
