import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(BalancePlatformSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdAccountHolders: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedAccountHoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransactionRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedules: t.procedure
    .input(
      v.object({
        balancePlatformId: v.string(),
        countryCode: v.optional(v.string()),
        currency: v.optional(v.string()),
      }),
    )
    .output(BalancePlatformConfigurationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesId: t.procedure
    .input(v.object({ balancePlatformId: v.string(), id: v.string() }))
    .output(BalancePlatformConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(v.object({ balancePlatformId: v.string(), webhookId: v.string() }))
    .output(WebhookSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(
      v.object({
        balancePlatformId: v.string(),
        webhookId: v.string(),
        conditions: v.optional(
          v.pipe(
            v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(20)),
            v.description(
              'The array of conditions a balance change must meet for Adyen to send the webhook.',
            ),
          ),
        ),
        currency: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
          ),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
          ),
        ),
        target: v.pipe(
          TargetSchema,
          v.description(
            'The type and ID of the resource about whose balance changes you want to be notified.',
          ),
        ),
        type: v.pipe(
          v.literal('balance'),
          v.description('The type of the webhook you are configuring. Set to **balance**.'),
        ),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      v.object({ balancePlatformId: v.string(), webhookId: v.string(), settingId: v.string() }),
    )
    .output(WebhookSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      v.object({ balancePlatformId: v.string(), webhookId: v.string(), settingId: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      v.object({
        balancePlatformId: v.string(),
        webhookId: v.string(),
        settingId: v.string(),
        conditions: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(20))),
            v.description(
              'The array of conditions a balance change must meet for Adyen to send the webhook.',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
            ),
          ),
        ),
        target: v.optional(
          v.pipe(
            TargetUpdateSchema,
            v.description(
              'The type and ID of the resource about whose balance changes you want to be notified.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('balance'),
            v.description('The type of the webhook you are configuring. Set to **balance**.'),
          ),
        ),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimits: t.procedure
    .input(
      v.object({
        id: v.string(),
        scope: v.optional(ScopeSchema),
        transferType: v.optional(TransferTypeSchema),
        status: v.optional(LimitStatusSchema),
      }),
    )
    .output(TransferLimitListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsIdTransferLimits: t.procedure
    .input(
      v.object({
        id: v.string(),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
          ),
        ),
        endsAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(v.string(), v.description('Your reference for the transfer limit.')),
        ),
        scaInformation: v.optional(
          v.pipe(
            CreateScaInformationSchema,
            v.description('Information for the Strong Customer Authentication (SCA)'),
          ),
        ),
        scope: v.pipe(
          ScopeSchema,
          v.description(
            'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
          ),
        ),
        startsAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            ),
          ),
        ),
        transferType: v.pipe(
          TransferTypeSchema,
          v.description(
            'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
          ),
        ),
      }),
    )
    .output(TransferLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .output(TransferLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
