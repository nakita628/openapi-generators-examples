import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmountSchema,
  BalancePlatformConfigurationSchema,
  BalancePlatformConfigurationsSchema,
  BalancePlatformSchema,
  ConditionSchema,
  CreateScaInformationSchema,
  LimitStatusSchema,
  PaginatedAccountHoldersResponseSchema,
  ScopeSchema,
  TargetSchema,
  TargetUpdateSchema,
  TransactionRulesResponseSchema,
  TransferLimitListResponseSchema,
  TransferLimitSchema,
  TransferTypeSchema,
  WebhookSettingSchema,
  WebhookSettingsSchema,
} from '../components'

export const getBalancePlatformsId = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{id}',
    tags: ['Platform'],
    summary: 'Get a balance platform',
    description: 'Returns a balance platform.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(BalancePlatformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsIdAccountHolders = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{id}/accountHolders',
    tags: ['Platform'],
    summary: 'Get all account holders under a balance platform',
    description:
      'Returns a paginated list of all the account holders that belong to the balance platform. To fetch multiple pages, use the query parameters. \n\nFor example, to limit the page to 5 account holders and to skip the first 20, use `/balancePlatforms/{id}/accountHolders?limit=5&offset=20`.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedAccountHoldersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsIdTransactionRules = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{id}/transactionRules',
    tags: ['Platform'],
    summary: 'Get all transaction rules for a balance platform',
    description: 'Returns a list of transaction rules associated with a balance platform.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(TransactionRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsBalancePlatformIdPayoutSchedules = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{balancePlatformId}/payoutSchedules',
    tags: ['Managed payout schedules'],
    summary: 'Get all managed payout schedules on your balance platform',
    description:
      'Returns a list of all the payout schedules that are configured for your balance platform. You can use query parameters to filter the elements that are returned in the list.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    z.object({
      balancePlatformId: z.string(),
      countryCode: z.string().exactOptional(),
      currency: z.string().exactOptional(),
    }),
  )
  .output(BalancePlatformConfigurationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsBalancePlatformIdPayoutSchedulesId = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{balancePlatformId}/payoutSchedules/{id}',
    tags: ['Managed payout schedules'],
    summary: 'Get a specific managed payout schedule on your balance platform',
    description:
      'Returns the specified managed payout schedule configured on your balance platform.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ balancePlatformId: z.string(), id: z.string() }))
  .output(BalancePlatformConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    tags: ['Balances'],
    summary: 'Get all balance webhook settings',
    description:
      'Returns all balance webhook settings configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ balancePlatformId: z.string(), webhookId: z.string() }))
  .output(WebhookSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings = os
  .route({
    method: 'POST',
    path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
    tags: ['Balances'],
    summary: 'Create a balance webhook setting',
    description:
      'Configures the criteria for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/1/post/balancePlatform.balanceAccount.balance.updated).\n\nAdyen sends balance webhooks to notify you of balance changes in your balance platform. They can be triggered when the balance reaches, exceeds, or drops below a specific value in a specific currency.\n\nYou can get notified about balance changes in your entire balance platform, in the balance accounts of a specific user, or a specific balance account. The hierarchy between the webhook settings are based on the following business logic:\n\n* Settings on a higher level apply to all lower level resources (balance platform > account holder > balance acocunt).\n\n* The most granular setting overrides higher level settings (balance account > account holder > balance platform).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      balancePlatformId: z.string(),
      webhookId: z.string(),
      conditions: z
        .array(ConditionSchema)
        .min(0)
        .max(20)
        .meta({
          description:
            'The array of conditions a balance change must meet for Adyen to send the webhook.',
        })
        .exactOptional(),
      currency: z
        .string()
        .min(1)
        .meta({
          description:
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
        }),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
        }),
      target: TargetSchema,
      type: z
        .literal('balance')
        .meta({ description: 'The type of the webhook you are configuring. Set to **balance**.' }),
    }),
  )
  .output(WebhookSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    tags: ['Balances'],
    summary: 'Get a balance webhook setting by id',
    description:
      'Returns the details of a specific balance webhook setting configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }))
  .output(WebhookSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId = os
  .route({
    method: 'DELETE',
    path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    tags: ['Balances'],
    summary: 'Delete a balance webhook setting by id',
    description:
      'Deletes a balance webhook setting that contains the conditions for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
    successStatus: 204,
    successDescription:
      'No Content - the request has been successfully processed, but there is no additional content.',
  })
  .input(z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId = os
  .route({
    method: 'PATCH',
    path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
    tags: ['Balances'],
    summary: 'Update a balance webhook setting by id',
    description:
      'Updates the conditions the balance change needs to meet for Adyen to send a [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      balancePlatformId: z.string(),
      webhookId: z.string(),
      settingId: z.string(),
      conditions: z
        .array(ConditionSchema)
        .min(0)
        .max(20)
        .nullable()
        .meta({
          description:
            'The array of conditions a balance change must meet for Adyen to send the webhook.',
        })
        .exactOptional(),
      currency: z
        .string()
        .min(1)
        .meta({
          description:
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description:
            'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
        })
        .exactOptional(),
      target: TargetUpdateSchema.exactOptional(),
      type: z
        .literal('balance')
        .meta({ description: 'The type of the webhook you are configuring. Set to **balance**.' })
        .exactOptional(),
    }),
  )
  .output(WebhookSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsIdTransferLimits = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{id}/transferLimits',
    tags: ['Transfer limits - balance platform level'],
    summary: 'Filter and view the transfer limits',
    description:
      "Filter and view the transfer limits configured for your balance platform using the balance platform's unique `id` and the available query parameters.\n",
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      scope: ScopeSchema.exactOptional(),
      transferType: TransferTypeSchema.exactOptional(),
      status: LimitStatusSchema.exactOptional(),
    }),
  )
  .output(TransferLimitListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBalancePlatformsIdTransferLimits = os
  .route({
    method: 'POST',
    path: '/balancePlatforms/{id}/transferLimits',
    tags: ['Transfer limits - balance platform level'],
    summary: 'Create a transfer limit',
    description:
      'Create a transfer limit for your balance platform using the unique `id` of your balance platform.\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      amount: AmountSchema,
      endsAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
        })
        .exactOptional(),
      reference: z
        .string()
        .meta({ description: 'Your reference for the transfer limit.' })
        .exactOptional(),
      scaInformation: CreateScaInformationSchema.exactOptional(),
      scope: ScopeSchema,
      startsAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
        })
        .exactOptional(),
      transferType: TransferTypeSchema,
    }),
  )
  .output(TransferLimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalancePlatformsIdTransferLimitsTransferLimitId = os
  .route({
    method: 'GET',
    path: '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    tags: ['Transfer limits - balance platform level'],
    summary: 'Get the details of a transfer limit',
    description: 'Get the details of a transfer limit using its unique `transferLimitId`.\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ id: z.string(), transferLimitId: z.string() }))
  .output(TransferLimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBalancePlatformsIdTransferLimitsTransferLimitId = os
  .route({
    method: 'DELETE',
    path: '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
    tags: ['Transfer limits - balance platform level'],
    summary: 'Delete a scheduled or pending transfer limit',
    description:
      'Delete a scheduled or pending transfer limit using its unique `transferLimitId`. You cannot delete an active limit.\n',
    successStatus: 204,
    successDescription: 'No Content - The request has succeeded.',
  })
  .input(z.object({ id: z.string(), transferLimitId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
