import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventTypeIdSchema, TargetSchema, UpdateNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const updateNotificationRuleRouter = t.router({
  postUpdateNotificationRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9\-_ ]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the notification rule.' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description:
                'The status of the notification rule. Valid statuses include enabled (sending notifications) or disabled (not sending notifications).',
            }),
          ),
          EventTypeIds: Schema.optionalKey(
            Schema.Array(EventTypeIdSchema).annotate({
              description:
                'A list of event types associated with this notification rule. For a complete list of event types and IDs, see <a href="https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api">Notification concepts</a> in the <i>Developer Tools Console User Guide</i>.',
            }),
          ),
          Targets: Schema.optionalKey(
            Schema.Array(TargetSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'The address and type of the targets to receive notifications from this notification rule.',
              }),
          ),
          DetailType: Schema.optionalKey(
            Schema.Literals(['BASIC', 'FULL']).annotate({
              description:
                'The level of detail to include in the notifications for this resource. BASIC will include only the contents of the event as it would appear in Amazon CloudWatch. FULL will include any supplemental information provided by AWS CodeStar Notifications and/or the service for the resource for which the notification is created.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNotificationRuleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
