import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationRuleRouter = t.router({
  postDeleteNotificationRule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
