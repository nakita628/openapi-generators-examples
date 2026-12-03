import { os } from '@orpc/server'
import * as z from 'zod'

export const getAlerts = os
  .route({
    method: 'GET',
    path: '/alerts',
    tags: ['Alerts'],
    summary: 'Retrieve all alerts',
    description:
      '**This endpoint allows you to retrieve all of your alerts.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
  })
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
            .meta({ description: 'A Unix timestamp indicating when the alert was last modified.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The list of alerts.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlerts = os
  .route({
    method: 'POST',
    path: '/alerts',
    tags: ['Alerts'],
    summary: 'Create a new Alert',
    description:
      '**This endpoint allows you to create a new alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. There are two types of alerts that can be created with this endpoint:\n\n* `usage_limit` allows you to set the threshold at which an alert will be sent.\n* `stats_notification` allows you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
    successStatus: 201,
  })
  .input(
    z
      .object({
        email_to: z
          .email()
          .nullable()
          .meta({
            description: 'The email address the alert will be sent to.\nExample: test@example.com',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/alerts/{alert_id}',
    tags: ['Alerts'],
    summary: 'Retrieve a specific alert',
    description:
      '**This endpoint allows you to retrieve a specific alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
  })
  .input(
    z.object({
      alert_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlertsAlertId = os
  .route({
    method: 'DELETE',
    path: '/alerts/{alert_id}',
    tags: ['Alerts'],
    summary: 'Delete an alert',
    description:
      '**This endpoint allows you to delete an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
    successStatus: 204,
  })
  .input(
    z.object({
      alert_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAlertsAlertId = os
  .route({
    method: 'PATCH',
    path: '/alerts/{alert_id}',
    tags: ['Alerts'],
    summary: 'Update an alert',
    description:
      '**This endpoint allows you to update an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
  })
  .input(
    z.object({
      alert_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
