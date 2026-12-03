import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmountSchema,
  BalanceAccountConfigurationSchema,
  BalanceAccountConfigurationsSchema,
  BalanceAccountInfoSchema,
  BalanceAccountSchema,
  BalanceSweepConfigurationsResponseSchema,
  CreateScaInformationSchema,
  LimitStatusSchema,
  PaginatedPaymentInstrumentsResponseSchema,
  PayoutScheduleExecutionsSchema,
  PayoutSweepExecutionsSchema,
  PlatformPaymentConfigurationSchema,
  RecurringTopUpSchema,
  RecurringTopUpsResultSchema,
  ScopeSchema,
  SweepConfigurationV2Schema,
  SweepCounterpartySchema,
  SweepScheduleSchema,
  TopUpAmountSchema,
  TopUpAmountUpdateSchema,
  TopUpCounterpartySchema,
  TransactionRulesResponseSchema,
  TransferLimitListResponseSchema,
  TransferLimitSchema,
  TransferTypeSchema,
  TriggerSchema,
  TriggerUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const balanceAccountsRouter = t.router({
  postBalanceAccounts: t.procedure
    .input(BalanceAccountInfoSchema)
    .output(BalanceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweeps: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(BalanceSweepConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdSweeps: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        category: v.optional(
          v.pipe(
            v.picklist(['bank', 'internal', 'platformPayment']),
            v.description(
              'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
            ),
          ),
        ),
        counterparty: v.pipe(
          SweepCounterpartySchema,
          v.description(
            'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
            ),
          ),
        ),
        priorities: v.optional(
          v.pipe(
            v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
            v.description(
              'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.picklist([
              'accountHierarchyNotActive',
              'amountLimitExceeded',
              'approved',
              'counterpartyAccountBlocked',
              'counterpartyAccountClosed',
              'counterpartyAccountNotFound',
              'counterpartyAddressRequired',
              'counterpartyBankTimedOut',
              'counterpartyBankUnavailable',
              'directDebitNotSupported',
              'error',
              'notEnoughBalance',
              'refusedByCounterpartyBank',
              'routeNotFound',
              'transferInstrumentDoesNotExist',
              'unknown',
            ]),
            v.description('The reason for disabling the sweep.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        reasonDetail: v.optional(
          v.pipe(
            v.string(),
            v.description('The human readable reason for disabling the sweep.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('Your reference for the sweep configuration.'),
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description(
              'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
            ),
          ),
        ),
        schedule: v.pipe(
          SweepScheduleSchema,
          v.description(
            'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        sweepAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
            ),
          ),
        ),
        targetAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
            ),
          ),
        ),
        triggerAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['pull', 'push']), 'push'),
          v.description(
            'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
          ),
        ),
      }),
    )
    .output(SweepConfigurationV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(v.object({ balanceAccountId: v.string(), sweepId: v.string() }))
    .output(SweepConfigurationV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(v.object({ balanceAccountId: v.string(), sweepId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdSweepsSweepId: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        sweepId: v.string(),
        category: v.optional(
          v.pipe(
            v.picklist(['bank', 'internal', 'platformPayment']),
            v.description(
              'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
            ),
          ),
        ),
        counterparty: v.optional(
          v.pipe(
            SweepCounterpartySchema,
            v.description(
              'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the sweep.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        priorities: v.optional(
          v.pipe(
            v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
            v.description(
              'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.picklist([
              'accountHierarchyNotActive',
              'amountLimitExceeded',
              'approved',
              'counterpartyAccountBlocked',
              'counterpartyAccountClosed',
              'counterpartyAccountNotFound',
              'counterpartyAddressRequired',
              'counterpartyBankTimedOut',
              'counterpartyBankUnavailable',
              'directDebitNotSupported',
              'error',
              'notEnoughBalance',
              'refusedByCounterpartyBank',
              'routeNotFound',
              'transferInstrumentDoesNotExist',
              'unknown',
            ]),
            v.description('The reason for disabling the sweep.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        reasonDetail: v.optional(
          v.pipe(
            v.string(),
            v.description('The human readable reason for disabling the sweep.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('Your reference for the sweep configuration.'),
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description(
              'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            SweepScheduleSchema,
            v.description(
              'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        sweepAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
            ),
          ),
        ),
        targetAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
            ),
          ),
        ),
        triggerAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['pull', 'push']), 'push'),
          v.description(
            'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
          ),
        ),
      }),
    )
    .output(SweepConfigurationV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BalanceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        accountHolderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(300)),
            v.description(
              'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
            ),
          ),
        ),
        platformPaymentConfiguration: v.optional(
          v.pipe(
            PlatformPaymentConfigurationSchema,
            v.description(
              'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(150)),
            v.description('Your reference to the balance account.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'inactive', 'suspended']),
            v.description(
              'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
            ),
          ),
        ),
      }),
    )
    .output(BalanceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdPaymentInstruments: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(PaginatedPaymentInstrumentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransactionRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedules: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        currency: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
      }),
    )
    .output(BalanceAccountConfigurationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdPayoutSchedules: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        balancePlatformPayoutScheduleId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the payout schedule that is applied to the balance account.',
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether the payout schedule is enabled immediately after it is created.',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.picklist(['daily', 'weekly', 'weekdays', 'monthly']),
            v.description(
              'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        frequencyValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        maxPayoutAmount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            ),
          ),
        ),
        minPayoutAmount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The merchant reference that will be shown only in the schedule.'),
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        retainedAmount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
            ),
          ),
        ),
        salesDayClosingTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        transferInstrumentId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the transfer instrument to which the funds are paid out.',
          ),
        ),
      }),
    )
    .output(BalanceAccountConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(v.object({ balanceAccountId: v.string(), id: v.string() }))
    .output(BalanceAccountConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(v.object({ balanceAccountId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesId: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether the payout schedule is enabled immediately after it is created.',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.picklist(['daily', 'weekly', 'weekdays', 'monthly']),
            v.description(
              'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        frequencyValue: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        maxPayoutAmount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            ),
          ),
        ),
        minPayoutAmount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The merchant reference that will be shown only in the schedule.'),
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
            ),
          ),
        ),
        retainedAmount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
            ),
          ),
        ),
        salesDayClosingTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        transferInstrumentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the transfer instrument to which the funds are paid out.',
            ),
          ),
        ),
      }),
    )
    .output(BalanceAccountConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        id: v.string(),
        results: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(10),
          ),
        ),
        offset: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(PayoutScheduleExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdRecurringTopUps: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(RecurringTopUpsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalanceAccountsBalanceAccountIdRecurringTopUps: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        counterparty: v.pipe(
          TopUpCounterpartySchema,
          v.description('The details about the counterparty that is funding the top-up. '),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description(
            'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)),
            v.description(
              ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        topUpAmount: v.pipe(
          TopUpAmountSchema,
          v.description(
            'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
          ),
        ),
        trigger: v.pipe(
          TriggerSchema,
          v.description(
            'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
          ),
        ),
      }),
    )
    .output(RecurringTopUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: t.procedure
    .input(v.object({ balanceAccountId: v.string(), topUpId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        topUpId: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
            v.description(
              'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
            ),
          ),
        ),
        referenceForBeneficiary: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80))),
            v.description(
              ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive'])),
            v.description(
              'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        topUpAmount: v.optional(
          v.pipe(
            TopUpAmountUpdateSchema,
            v.description(
              'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
            ),
          ),
        ),
        trigger: v.optional(
          v.pipe(
            TriggerUpdateSchema,
            v.description(
              'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
            ),
          ),
        ),
      }),
    )
    .output(RecurringTopUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions: t.procedure
    .input(
      v.object({
        balanceAccountId: v.string(),
        sweepId: v.string(),
        results: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(10),
          ),
          10,
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(PayoutSweepExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimits: t.procedure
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
  postBalanceAccountsIdTransferLimits: t.procedure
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
  postBalanceAccountsIdTransferLimitsApprove: t.procedure
    .input(
      v.object({
        id: v.string(),
        transferLimitIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2147483647)),
          v.description(
            'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimitsCurrent: t.procedure
    .input(
      v.object({
        id: v.string(),
        scope: v.optional(ScopeSchema),
        transferType: v.optional(TransferTypeSchema),
      }),
    )
    .output(TransferLimitListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceAccountsIdTransferLimitsTransferLimitId: t.procedure
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .output(TransferLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalanceAccountsIdTransferLimitsTransferLimitId: t.procedure
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
