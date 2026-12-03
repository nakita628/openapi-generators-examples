import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .output(
      z
        .array(
          z.object({
            created_at: z
              .int()
              .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
            email_to: z
              .string()
              .meta({ description: 'The email address that the alert will be sent to.' }),
            frequency: z
              .string()
              .meta({
                description:
                  'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
              })
              .exactOptional(),
            id: z.int().meta({ description: 'The ID of the alert.' }),
            percentage: z
              .int()
              .meta({
                description:
                  'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
              })
              .exactOptional(),
            type: z
              .enum(['usage_limit', 'stats_notification'])
              .meta({ description: 'The type of alert.' }),
            updated_at: z
              .int()
              .meta({
                description: 'A Unix timestamp indicating when the alert was last modified.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The list of alerts.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .input(
      z
        .object({
          email_to: z
            .email()
            .nullable()
            .meta({
              description:
                'The email address the alert will be sent to.\nExample: test@example.com',
            }),
          frequency: z
            .string()
            .meta({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            })
            .exactOptional(),
          percentage: z
            .int()
            .meta({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            })
            .exactOptional(),
          type: z
            .enum(['stats_notification', 'usage_limit'])
            .meta({
              description:
                'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            }),
        })
        .meta({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
    )
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .email()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z.string().meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(z.object({ alert_id: z.int() }))
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .string()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z
          .enum(['usage_alert', 'stats_notification'])
          .meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertsAlertId: t.procedure
    .input(z.object({ alert_id: z.int() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAlertsAlertId: t.procedure
    .input(
      z.object({
        alert_id: z.int(),
        email_to: z
          .string()
          .meta({
            description:
              'The new email address you want your alert to be sent to.\nExample: test@example.com',
          })
          .exactOptional(),
        frequency: z
          .string()
          .meta({
            description:
              'The new frequency at which to send the stats_notification alert.\nExample: monthly',
          })
          .exactOptional(),
        percentage: z
          .int()
          .meta({
            description:
              'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        created_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was created.' }),
        email_to: z
          .string()
          .meta({ description: 'The email address that the alert will be sent to.' }),
        frequency: z
          .string()
          .meta({
            description:
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the alert.' }),
        percentage: z
          .int()
          .meta({
            description:
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          })
          .exactOptional(),
        type: z
          .enum(['usage_alert', 'stats_notification'])
          .meta({ description: 'The type of alert.' }),
        updated_at: z
          .int()
          .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
