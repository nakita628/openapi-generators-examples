import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const describeNotificationRuleRouter = t.router({
  postDescribeNotificationRule: t.procedure
    .input(
      z.object({
        Arn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
      }),
    )
    .output(DescribeNotificationRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
