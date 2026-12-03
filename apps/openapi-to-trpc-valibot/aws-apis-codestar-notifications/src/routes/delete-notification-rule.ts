import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationRuleRouter = t.router({
  postDeleteNotificationRule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
