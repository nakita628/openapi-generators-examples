import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const describeNotificationRuleRouter = t.router({
  postDescribeNotificationRule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
