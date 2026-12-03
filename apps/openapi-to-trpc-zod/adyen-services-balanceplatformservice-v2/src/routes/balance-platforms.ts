import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const balancePlatformsRouter = t.router({
  getBalancePlatformsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BalancePlatformSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdAccountHolders: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedAccountHoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransactionRules: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedules: t.procedure
    .input(
      z.object({
        balancePlatformId: z.string(),
        countryCode: z.string().exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .output(BalancePlatformConfigurationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesId: t.procedure
    .input(z.object({ balancePlatformId: z.string(), id: z.string() }))
    .output(BalancePlatformConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(z.object({ balancePlatformId: z.string(), webhookId: z.string() }))
    .output(WebhookSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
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
        target: TargetSchema.meta({
          description:
            'The type and ID of the resource about whose balance changes you want to be notified.',
        }),
        type: z
          .literal('balance')
          .meta({
            description: 'The type of the webhook you are configuring. Set to **balance**.',
          }),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }),
    )
    .output(WebhookSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      z.object({ balancePlatformId: z.string(), webhookId: z.string(), settingId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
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
        target: TargetUpdateSchema.meta({
          description:
            'The type and ID of the resource about whose balance changes you want to be notified.',
        }).exactOptional(),
        type: z
          .literal('balance')
          .meta({ description: 'The type of the webhook you are configuring. Set to **balance**.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimits: t.procedure
    .input(
      z.object({
        id: z.string(),
        scope: ScopeSchema.exactOptional(),
        transferType: TransferTypeSchema.exactOptional(),
        status: LimitStatusSchema.exactOptional(),
      }),
    )
    .output(TransferLimitListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsIdTransferLimits: t.procedure
    .input(
      z.object({
        id: z.string(),
        amount: AmountSchema.meta({
          description:
            'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
        }),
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
        scaInformation: CreateScaInformationSchema.meta({
          description: 'Information for the Strong Customer Authentication (SCA)',
        }).exactOptional(),
        scope: ScopeSchema.meta({
          description:
            'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
        }),
        startsAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
          })
          .exactOptional(),
        transferType: TransferTypeSchema.meta({
          description:
            'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
        }),
      }),
    )
    .output(TransferLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(z.object({ id: z.string(), transferLimitId: z.string() }))
    .output(TransferLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(z.object({ id: z.string(), transferLimitId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
