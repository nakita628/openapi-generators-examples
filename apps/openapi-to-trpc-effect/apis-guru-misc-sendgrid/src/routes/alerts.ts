import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            created_at: Schema.Number.check(Schema.isInt()).annotate({
              description: 'A Unix timestamp indicating when the alert was created.',
            }),
            email_to: Schema.String.annotate({
              description: 'The email address that the alert will be sent to.',
            }),
            frequency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
              }),
            ),
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the alert.',
            }),
            percentage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
              }),
            ),
            type: Schema.Literals(['usage_limit', 'stats_notification']).annotate({
              description: 'The type of alert.',
            }),
            updated_at: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'A Unix timestamp indicating when the alert was last modified.',
              }),
            ),
          }),
        ).annotate({ description: 'The list of alerts.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_to: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({
            description: 'The email address the alert will be sent to.\nExample: test@example.com',
          }),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            }),
          ),
          type: Schema.Literals(['stats_notification', 'usage_limit']).annotate({
            description:
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was created.',
          }),
          email_to: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address that the alert will be sent to.' }),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the alert.' }),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            }),
          ),
          type: Schema.String.annotate({ description: 'The type of alert.' }),
          updated_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was last modified.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ alert_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was created.',
          }),
          email_to: Schema.String.annotate({
            description: 'The email address that the alert will be sent to.',
          }),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the alert.' }),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            }),
          ),
          type: Schema.Literals(['usage_alert', 'stats_notification']).annotate({
            description: 'The type of alert.',
          }),
          updated_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was last modified.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ alert_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_id: Schema.Number.check(Schema.isInt()),
          email_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was created.',
          }),
          email_to: Schema.String.annotate({
            description: 'The email address that the alert will be sent to.',
          }),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
            }),
          ),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the alert.' }),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            }),
          ),
          type: Schema.Literals(['usage_alert', 'stats_notification']).annotate({
            description: 'The type of alert.',
          }),
          updated_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A Unix timestamp indicating when the alert was last modified.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
