import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type(
      type({
        created_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was created.',
        ),
        email_to: type('string').describe('The email address that the alert will be sent to.'),
        'frequency?': type('string').describe(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
        ),
        id: type('number.integer').describe('The ID of the alert.'),
        'percentage?': type('number.integer').describe(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
        type: type("'usage_limit' | 'stats_notification'").describe('The type of alert.'),
        'updated_at?': type('number.integer').describe(
          'A Unix timestamp indicating when the alert was last modified.',
        ),
      }),
    )
      .array()
      .describe('The list of alerts.'),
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
    type({
      email_to: type('string.email | null').describe(
        'The email address the alert will be sent to.\nExample: test@example.com',
      ),
      'frequency?': type('string').describe(
        'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
      ),
      'percentage?': type('number.integer').describe(
        'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
      ),
      type: type("'stats_notification' | 'usage_limit'").describe(
        'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
      ),
    }),
  )
  .output(
    type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string.email').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type('string').describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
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
    type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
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
    type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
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
    type({
      alert_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'email_to?': type('string').describe(
        'The new email address you want your alert to be sent to.\nExample: test@example.com',
      ),
      'frequency?': type('string').describe(
        'The new frequency at which to send the stats_notification alert.\nExample: monthly',
      ),
      'percentage?': type('number.integer').describe(
        'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
      ),
    }),
  )
  .output(
    type({
      created_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was created.',
      ),
      email_to: type('string').describe('The email address that the alert will be sent to.'),
      'frequency?': type('string').describe(
        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      ),
      id: type('number.integer').describe('The ID of the alert.'),
      'percentage?': type('number.integer').describe(
        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      ),
      type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
      updated_at: type('number.integer').describe(
        'A Unix timestamp indicating when the alert was last modified.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
