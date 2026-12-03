import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationRuleRouter = t.router({
  postDeleteNotificationRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the notification rule you want to delete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteNotificationRuleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
