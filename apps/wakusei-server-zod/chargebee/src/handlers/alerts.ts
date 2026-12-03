import { os } from '@orpc/server'
import * as z from 'zod'
import { AlertSchema, AlertStatusSchema } from '../components'

export const getAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/alerts/{alert-id}',
    tags: ['alerts'],
    summary: 'Retrieve an alert',
    description:
      'Retrieves a single alert configuration by `alert_id`. This returns the rule definition only and does not include runtime evaluation state.  \n**Note:** To check whether a subscription is currently `within_limit` or `in_alarm` for this alert, use [List alert statuses for an alert](/docs/api/alert_statuses/list-alert-statuses-for-an-alert).\n',
  })
  .input(z.object({ 'alert-id': z.string() }))
  .output(
    z
      .object({ alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertId = os
  .route({
    method: 'POST',
    path: '/alerts/{alert-id}',
    tags: ['alerts'],
    summary: 'Update an alert',
    description:
      'Updates an existing alert configuration. Use this to change the `threshold` values or toggle the `status` between `enabled` and `disabled`.  \n\n### Impacts\n\n**Alert status on threshold change**  \nWhen the threshold is updated for an alert, the `alarm_status` for all impacted subscriptions is reset to `within_limit`. The alert is re-evaluated the next time Chargebee processes data relevant to that alert.  \n**Alert status on disable**  \nWhen the alert `status` is changed to `disabled`, all further evaluation stops. No webhooks are fired for this alert while it is disabled. When the alert is re-enabled, the `alarm_status` is set to `within_limit` and is re-evaluated when Chargebee next processes relevant data for the alert.\n',
  })
  .input(z.object({ 'alert-id': z.string() }))
  .output(
    z
      .object({ alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertsAlertIdDelete = os
  .route({
    method: 'POST',
    path: '/alerts/{alert-id}/delete',
    tags: ['alerts'],
    summary: 'Delete an alert',
    description:
      'Deletes an alert configuration. Only subscription-scoped alerts can be deleted using this endpoint.  \n**Important**\n\nThis operation cannot delete global alerts. To stop a global alert from firing, [update the alert](/docs/api/alerts/update-an-alert) and set `status` to `disabled` instead.  \n\n### Impacts\n\n**Alert configuration**  \nThe alert configuration is permanently deleted from the system and cannot be recovered.  \n**Alert statuses**  \nAll [alert statuses](/docs/api/alert_statuses) associated with this alert are removed. No further evaluation takes place, and no `alert_status_changed` webhooks are fired for this alert going forward.\n',
  })
  .input(z.object({ 'alert-id': z.string() }))
  .output(
    z
      .object({ alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlerts = os
  .route({
    method: 'GET',
    path: '/alerts',
    tags: ['alerts'],
    summary: 'List alerts',
    description:
      'Returns a list of alert configurations meeting **all** the conditions specified in the filter parameters below. Results include both global and subscription-scoped alerts.  \n**Note:** To retrieve only the alerts that are in effect for a specific subscription (after resolving global rules and overrides), use [List applicable alerts](/docs/api/alerts/list-applicable-alerts-for-a-subscription) instead.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['usage_exceeded', 'spend_exceeded', 'credit_balance_dropped'])
                .meta({
                  description:
                    '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      subscription_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['enabled', 'disabled'])
                .meta({
                  description: '* `enabled` - enabled\n* `disabled` - disabled',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                alert: AlertSchema.meta({ description: 'Resource object representing alert' }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlerts = os
  .route({
    method: 'POST',
    path: '/alerts',
    tags: ['alerts'],
    summary: 'Create an alert',
    description:
      'Creates a new alert configuration. Depending on `type`, the alert can monitor usage, spend, or credit balance, and it can be [global or subscription-scoped](/docs/api/alerts/alert-object#global-vs-subscription-alerts) depending on whether `subscription_id` is provided.  \n**Note:** Creating an alert defines the threshold rule only. After an alert is created, Chargebee begins evaluating it as relevant billing data changes are processed. Alert statuses are created and updated during alert evaluation. The runtime evaluation state for each subscription is available via the [Alert Status](/docs/api/alert_statuses) endpoints.  \n\n### Prerequisites \\& Constraints\n\n* For `usage_exceeded` alerts, `metered_feature_id` must reference an existing metered feature configured on your site.\n* For `spend_exceeded` alerts, provide `currency_code`.\n* For `credit_balance_dropped` alerts, provide `unit_id` to identify the credit unit the alert applies to.\n* Provide only the input that matches the alert `type`: `metered_feature_id`, `currency_code`, and `unit_id` are mutually exclusive.\n* For `spend_exceeded` alerts, `threshold` `mode` is optional and defaults to `absolute` when omitted; if provided, it must be `absolute`. For `credit_balance_dropped` alerts, `threshold` `mode` must be `absolute`. Only `usage_exceeded` alerts support `percentage` mode.\n* For `filter_conditions`, only `plan_price_id` is supported as the `field`, with operator `equals` or `not_equals`.  \n\n### Use Cases\n\nCreate a usage alert  \nSet `type` to `usage_exceeded` and provide `metered_feature_id`. Use a `percentage` threshold to fire relative to the plan or feature quota (for example, at 90%), or an `absolute` threshold to fire at a specific usage quantity.  \nCreate a spend alert  \nSet `type` to `spend_exceeded` and provide `currency_code`. The alert monitors the usage-based spend accumulated from metered addons (counting only usage beyond the included entitlement) and fires when it reaches the `absolute` threshold amount in that currency.  \nCreate a credit balance alert  \nSet `type` to `credit_balance_dropped` and provide `unit_id`. The alert fires when the [credit balance](/docs/api/ledger_account_balances) for that unit drops to or below the `absolute` threshold.\n',
  })
  .output(
    z
      .object({ alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsAlertIdAlertStatuses = os
  .route({
    method: 'GET',
    path: '/alerts/{alert-id}/alert_statuses',
    tags: ['alerts'],
    summary: 'List alert statuses for an alert',
    description:
      'Returns the runtime state of a specific [alert](/docs/api/alerts) across all impacted subscriptions. Each entry indicates whether a subscription is `within_limit` or `in_alarm` for the given alert.\n\nUse this endpoint to monitor which subscriptions are currently breaching a threshold, for example when building internal dashboards or CSM workflows.  \n\n### Prerequisites \\& Constraints\n\n* The `alert_id` must reference a global alert. Subscription-scoped alerts return a 400 error since they apply to only one subscription --- use [List alert statuses for a subscription](/docs/api/alert_statuses/list-alert-statuses-for-a-subscription) instead.\n',
  })
  .input(
    z.object({
      'alert-id': z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      alarm_status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['within_limit', 'in_alarm'])
                .meta({
                  description: '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                alert_status: AlertStatusSchema.meta({
                  description: 'Resource object representing alert_status',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
