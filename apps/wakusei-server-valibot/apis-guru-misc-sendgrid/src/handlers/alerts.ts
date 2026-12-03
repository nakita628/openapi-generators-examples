import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.array(
        v.object({
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('A Unix timestamp indicating when the alert was created.'),
          ),
          email_to: v.pipe(
            v.string(),
            v.description('The email address that the alert will be sent to.'),
          ),
          frequency: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
              ),
            ),
          ),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
          percentage: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
              ),
            ),
          ),
          type: v.pipe(
            v.picklist(['usage_limit', 'stats_notification']),
            v.description('The type of alert.'),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('A Unix timestamp indicating when the alert was last modified.'),
            ),
          ),
        }),
      ),
      v.description('The list of alerts.'),
    ),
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
    v.pipe(
      v.object({
        email_to: v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('The email address the alert will be sent to.\nExample: test@example.com'),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            ),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['stats_notification', 'usage_limit']),
          v.description(
            'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
          ),
        ),
      }),
      v.metadata({
        examples: [
          { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
        ],
      }),
    ),
  )
  .output(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was created.'),
      ),
      email_to: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address that the alert will be sent to.'),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
      percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('The type of alert.')),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was last modified.'),
      ),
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
    v.object({
      alert_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was created.'),
      ),
      email_to: v.pipe(
        v.string(),
        v.description('The email address that the alert will be sent to.'),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
      percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['usage_alert', 'stats_notification']),
        v.description('The type of alert.'),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was last modified.'),
      ),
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
    v.object({
      alert_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({})))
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
    v.object({
      alert_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      email_to: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The new email address you want your alert to be sent to.\nExample: test@example.com',
          ),
        ),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The new frequency at which to send the stats_notification alert.\nExample: monthly',
          ),
        ),
      ),
      percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was created.'),
      ),
      email_to: v.pipe(
        v.string(),
        v.description('The email address that the alert will be sent to.'),
      ),
      frequency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
      percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['usage_alert', 'stats_notification']),
        v.description('The type of alert.'),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A Unix timestamp indicating when the alert was last modified.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
