import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddNotificationChannelResponseSchema,
  ListNotificationChannelsResponseSchema,
  NotificationFilterConfigSchema,
  RemoveNotificationChannelResponseSchema,
  SnsChannelConfigSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannels: t.procedure
    .input(
      v.object({
        Config: v.pipe(
          v.partial(
            v.object({
              Sns: v.intersect([
                SnsChannelConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
                  ),
                ),
              ]),
              Filters: v.intersect([
                NotificationFilterConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
          ),
        ),
      }),
    )
    .output(AddNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(v.partial(v.object({ NextToken: v.string() })))
    .output(ListNotificationChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(RemoveNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
