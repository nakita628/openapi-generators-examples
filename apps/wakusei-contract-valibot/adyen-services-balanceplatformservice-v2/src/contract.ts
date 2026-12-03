import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountHolderCapabilitySchema,
  AccountHolderInfoSchema,
  AccountHolderSchema,
  AmountSchema,
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  AssociationDelegatedAuthenticationDataSchema,
  AssociationFinaliseResponseSchema,
  AssociationInitiateResponseSchema,
  AuthorisedCardUsersSchema,
  BalanceAccountConfigurationSchema,
  BalanceAccountConfigurationsSchema,
  BalanceAccountInfoSchema,
  BalanceAccountSchema,
  BalancePlatformConfigurationSchema,
  BalancePlatformConfigurationsSchema,
  BalancePlatformSchema,
  BalanceSweepConfigurationsResponseSchema,
  BankAccountIdentificationValidationRequestSchema,
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  CapitalGrantAccountSchema,
  CardInfoSchema,
  ConditionSchema,
  ContactDetailsSchema,
  CreateScaInformationSchema,
  DelegatedAuthenticationDataSchema,
  FinishScaDeviceRegistrationResponseSchema,
  GetNetworkTokenResponseSchema,
  GetTaxFormResponseSchema,
  GrantOfferSchema,
  GrantOffersSchema,
  LimitStatusSchema,
  ListAssociationsResponseSchema,
  ListMandatesResponseSchema,
  ListNetworkTokensResponseSchema,
  MandateSchema,
  NetworkTokenActivationDataResponseSchema,
  PaginatedAccountHoldersResponseSchema,
  PaginatedBalanceAccountsResponseSchema,
  PaginatedGetCardOrderItemResponseSchema,
  PaginatedGetCardOrderResponseSchema,
  PaginatedPaymentInstrumentsResponseSchema,
  PaymentInstrumentGroupInfoSchema,
  PaymentInstrumentGroupSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentRevealResponseSchema,
  PaymentInstrumentSchema,
  PayoutScheduleExecutionsSchema,
  PayoutSweepExecutionsSchema,
  PinChangeRequestSchema,
  PinChangeResponseSchema,
  PlatformPaymentConfigurationSchema,
  PublicKeyResponseSchema,
  RecurringTopUpSchema,
  RecurringTopUpsResultSchema,
  RegisterSCAFinalResponseSchema,
  RegisterSCARequestSchema,
  RegisterSCAResponseSchema,
  RemoveAssociationRequestSchema,
  RevealPinRequestSchema,
  RevealPinResponseSchema,
  ScaEntitySchema,
  ScaEntityTypeSchema,
  ScopeSchema,
  SearchRegisteredDevicesResponseSchema,
  SubmitScaAssociationResponseSchema,
  SweepConfigurationV2Schema,
  SweepCounterpartySchema,
  SweepScheduleSchema,
  TargetSchema,
  TargetUpdateSchema,
  TaxFormSummaryResponseSchema,
  TopUpAmountSchema,
  TopUpAmountUpdateSchema,
  TopUpCounterpartySchema,
  TransactionRuleEntityKeySchema,
  TransactionRuleInfoSchema,
  TransactionRuleIntervalSchema,
  TransactionRuleResponseSchema,
  TransactionRuleRestrictionsSchema,
  TransactionRuleSchema,
  TransactionRulesResponseSchema,
  TransferLimitListResponseSchema,
  TransferLimitSchema,
  TransferRouteRequestSchema,
  TransferRouteResponseSchema,
  TransferTypeSchema,
  TriggerSchema,
  TriggerUpdateSchema,
  UpdatePaymentInstrumentSchema,
  VerificationDeadlineSchema,
  WebhookSettingSchema,
  WebhookSettingsSchema,
} from './components'

export const contract = {
  postAccountHolders: oc
    .route({
      method: 'POST',
      path: '/accountHolders',
      tags: ['Account holders'],
      summary: 'Create an account holder',
      description:
        'Creates an account holder linked to a [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AccountHolderInfoSchema)
    .output(AccountHolderSchema),
  getAccountHoldersId: oc
    .route({
      method: 'GET',
      path: '/accountHolders/{id}',
      tags: ['Account holders'],
      summary: 'Get an account holder',
      description: 'Returns an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(AccountHolderSchema),
  patchAccountHoldersId: oc
    .route({
      method: 'PATCH',
      path: '/accountHolders/{id}',
      tags: ['Account holders'],
      summary: 'Update an account holder',
      description:
        'Updates an account holder. When updating an account holder resource, if a parameter is not provided in the request, it is left unchanged.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        balancePlatform: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.record(v.string(), AccountHolderCapabilitySchema),
            v.description(
              'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
            ),
          ),
        ),
        contactDetails: v.optional(ContactDetailsSchema),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(300)),
            v.description('Your description for the account holder.'),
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
        migratedAccountHolderCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the migrated account holder in the classic integration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        primaryBalanceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
            ),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(150)),
            v.description('Your reference for the account holder.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'suspended']),
            v.description(
              'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
            ),
          ),
        ),
        verificationDeadlines: v.optional(
          v.pipe(
            v.array(VerificationDeadlineSchema),
            v.description(
              'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AccountHolderSchema),
  getAccountHoldersIdBalanceAccounts: oc
    .route({
      method: 'GET',
      path: '/accountHolders/{id}/balanceAccounts',
      tags: ['Account holders'],
      summary: 'Get all balance accounts of an account holder',
      description:
        'Returns a paginated list of the balance accounts associated with an account holder. To fetch multiple pages, use the query parameters. \n\nFor example, to limit the page to 5 balance accounts and skip the first 10, use `/accountHolders/{id}/balanceAccounts?limit=5&offset=10`.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(PaginatedBalanceAccountsResponseSchema),
  getAccountHoldersIdTaxForms: oc
    .route({
      method: 'GET',
      path: '/accountHolders/{id}/taxForms',
      tags: ['Account holders'],
      summary: 'Get a tax form',
      description:
        'Generates a tax form for account holders operating in the US. For more information, refer to US tax forms for [marketplaces](https://docs.adyen.com/marketplaces/us-tax-forms/) or [platforms](https://docs.adyen.com/platforms/us-tax-forms/) .',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        formType: v.picklist(['US1099k', 'US1099nec']),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        legalEntityId: v.optional(v.string()),
      }),
    )
    .output(GetTaxFormResponseSchema),
  getAccountHoldersIdTransactionRules: oc
    .route({
      method: 'GET',
      path: '/accountHolders/{id}/transactionRules',
      tags: ['Account holders'],
      summary: 'Get all transaction rules for an account holder',
      description: 'Returns a list of transaction rules associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema),
  postBalanceAccounts: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts',
      tags: ['Balance accounts'],
      summary: 'Create a balance account',
      description:
        'Creates a balance account that holds the funds of the associated account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(BalanceAccountInfoSchema)
    .output(BalanceAccountSchema),
  getBalanceAccountsBalanceAccountIdSweeps: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/sweeps',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Get all sweeps for a balance account',
      description:
        'Returns a list of the sweeps configured for a balance account.\n\nTo fetch multiple pages, use the query parameters. For example, to limit the page to 5 sweeps and to skip the first 10, use `/balanceAccounts/{balanceAccountId}/sweeps?limit=5&offset=10`.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(BalanceSweepConfigurationsResponseSchema),
  postBalanceAccountsBalanceAccountIdSweeps: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts/{balanceAccountId}/sweeps',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Create a sweep',
      description:
        'Creates a sweep that results in moving funds from or to a balance account.\n\nA sweep pulls in or pushes out funds based on a defined schedule, amount, currency, and a source or a destination.',
      successDescription: 'OK - the request has succeeded.',
    })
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
        counterparty: SweepCounterpartySchema,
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
        schedule: SweepScheduleSchema,
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        sweepAmount: v.optional(AmountSchema),
        targetAmount: v.optional(AmountSchema),
        triggerAmount: v.optional(AmountSchema),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['pull', 'push']), 'push'),
            v.description(
              'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
            ),
          ),
        ),
      }),
    )
    .output(SweepConfigurationV2Schema),
  getBalanceAccountsBalanceAccountIdSweepsSweepId: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Get a sweep',
      description: 'Returns a sweep.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ balanceAccountId: v.string(), sweepId: v.string() }))
    .output(SweepConfigurationV2Schema),
  deleteBalanceAccountsBalanceAccountIdSweepsSweepId: oc
    .route({
      method: 'DELETE',
      path: '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Delete a sweep',
      description: 'Deletes a sweep for a balance account.',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(v.object({ balanceAccountId: v.string(), sweepId: v.string() })),
  patchBalanceAccountsBalanceAccountIdSweepsSweepId: oc
    .route({
      method: 'PATCH',
      path: '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Update a sweep',
      description:
        'Updates a sweep. When updating a sweep resource, note that if a request parameter is not provided, the parameter is left unchanged.',
      successDescription: 'OK - the request has succeeded.',
    })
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
        counterparty: v.optional(SweepCounterpartySchema),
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
        schedule: v.optional(SweepScheduleSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
            ),
          ),
        ),
        sweepAmount: v.optional(AmountSchema),
        targetAmount: v.optional(AmountSchema),
        triggerAmount: v.optional(AmountSchema),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['pull', 'push']), 'push'),
            v.description(
              'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
            ),
          ),
        ),
      }),
    )
    .output(SweepConfigurationV2Schema),
  getBalanceAccountsId: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}',
      tags: ['Balance accounts'],
      summary: 'Get a balance account',
      description:
        'Returns a balance account and its balances for the default currency and other currencies with a non-zero balance.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(BalanceAccountSchema),
  patchBalanceAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/balanceAccounts/{id}',
      tags: ['Balance accounts'],
      summary: 'Update a balance account',
      description: 'Updates a balance account.',
      successDescription: 'OK - the request has succeeded.',
    })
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
        platformPaymentConfiguration: v.optional(PlatformPaymentConfigurationSchema),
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
    .output(BalanceAccountSchema),
  getBalanceAccountsIdPaymentInstruments: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}/paymentInstruments',
      tags: ['Balance accounts'],
      summary: 'Get payment instruments linked to a balance account',
      description:
        'Returns a paginated list of the payment instruments associated with a balance account. \n\nTo fetch multiple pages, use the query parameters.For example, to limit the page to 3 payment instruments which are in active status and to skip the first 6, use `/balanceAccounts/{id}/paymentInstruments?limit=3&offset=6&status=active`.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(PaginatedPaymentInstrumentsResponseSchema),
  getBalanceAccountsIdTransactionRules: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}/transactionRules',
      tags: ['Balance accounts'],
      summary: 'Get all transaction rules for a balance account',
      description: 'Returns a list of transaction rules associated with a balance account.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema),
  getBalancePlatformsId: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{id}',
      tags: ['Platform'],
      summary: 'Get a balance platform',
      description: 'Returns a balance platform.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(BalancePlatformSchema),
  getBalancePlatformsIdAccountHolders: oc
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
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(PaginatedAccountHoldersResponseSchema),
  getBalancePlatformsIdTransactionRules: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{id}/transactionRules',
      tags: ['Platform'],
      summary: 'Get all transaction rules for a balance platform',
      description: 'Returns a list of transaction rules associated with a balance platform.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema),
  getCardorders: oc
    .route({
      method: 'GET',
      path: '/cardorders',
      tags: ['Card orders'],
      summary: 'Get a list of card orders',
      description: 'Returns a paginated list of card orders.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        cardManufacturingProfileId: v.optional(v.string()),
        status: v.optional(v.string()),
        txVariantCode: v.optional(v.string()),
        createdSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdUntil: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        lockedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        lockedUntil: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        serviceCenter: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(PaginatedGetCardOrderResponseSchema),
  getCardordersIdItems: oc
    .route({
      method: 'GET',
      path: '/cardorders/{id}/items',
      tags: ['Card orders'],
      summary: 'Get card order items',
      description: 'Returns the item list of a specific card order.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(PaginatedGetCardOrderItemResponseSchema),
  getGrantAccountsId: oc
    .route({
      method: 'GET',
      path: '/grantAccounts/{id}',
      tags: ['Grant accounts'],
      summary: 'Get a grant account',
      description:
        'Returns the details of the [grant account](https://docs.adyen.com/platforms/capital#grant-account).',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(CapitalGrantAccountSchema),
  getGrantOffers: oc
    .route({
      method: 'GET',
      path: '/grantOffers',
      tags: ['Grant offers'],
      summary: 'Get all available grant offers',
      description:
        'Returns a list of all [grant offers](https://docs.adyen.com/platforms/capital#grant-offers) available for `accountHolderId` specified as a query parameter.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ accountHolderId: v.string() }))
    .output(GrantOffersSchema),
  getGrantOffersGrantOfferId: oc
    .route({
      method: 'GET',
      path: '/grantOffers/{grantOfferId}',
      tags: ['Grant offers'],
      summary: 'Get a grant offer',
      description: 'Returns the details of a single grant offer.',
      deprecated: true,
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ grantOfferId: v.string() }))
    .output(GrantOfferSchema),
  getNetworkTokensNetworkTokenId: oc
    .route({
      method: 'GET',
      path: '/networkTokens/{networkTokenId}',
      tags: ['Network tokens'],
      summary: 'Get a network token',
      description: 'Returns the details of a network token.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ networkTokenId: v.string() }))
    .output(GetNetworkTokenResponseSchema),
  patchNetworkTokensNetworkTokenId: oc
    .route({
      method: 'PATCH',
      path: '/networkTokens/{networkTokenId}',
      tags: ['Network tokens'],
      summary: 'Update a network token',
      description: 'Updates the status of the network token.',
      successStatus: 202,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(
      v.object({
        networkTokenId: v.string(),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'suspended', 'closed']),
            v.description(
              'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
            ),
          ),
        ),
      }),
    ),
  postPaymentInstrumentGroups: oc
    .route({
      method: 'POST',
      path: '/paymentInstrumentGroups',
      tags: ['Payment instrument groups'],
      summary: 'Create a payment instrument group',
      description:
        'Creates a payment instrument group to associate and group payment instrument resources together. You can apply a transaction rule to a payment instrument group.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentInstrumentGroupInfoSchema)
    .output(PaymentInstrumentGroupSchema),
  getPaymentInstrumentGroupsId: oc
    .route({
      method: 'GET',
      path: '/paymentInstrumentGroups/{id}',
      tags: ['Payment instrument groups'],
      summary: 'Get a payment instrument group',
      description: 'Returns the details of a payment instrument group.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(PaymentInstrumentGroupSchema),
  getPaymentInstrumentGroupsIdTransactionRules: oc
    .route({
      method: 'GET',
      path: '/paymentInstrumentGroups/{id}/transactionRules',
      tags: ['Payment instrument groups'],
      summary: 'Get all transaction rules for a payment instrument group',
      description:
        'Returns a list of all the transaction rules associated with a payment instrument group.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema),
  postPaymentInstruments: oc
    .route({
      method: 'POST',
      path: '/paymentInstruments',
      tags: ['Payment instruments'],
      summary: 'Create a payment instrument',
      description:
        'Creates a payment instrument to issue a physical card, a virtual card, or a business account to your user.\n\n For more information, refer to [Issue cards](https://docs.adyen.com/issuing/create-cards) or [Issue business accounts](https://docs.adyen.com/platforms/business-accounts).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentInstrumentInfoSchema)
    .output(PaymentInstrumentSchema),
  postPaymentInstrumentsReveal: oc
    .route({
      method: 'POST',
      path: '/paymentInstruments/reveal',
      tags: ['Payment instruments'],
      summary: 'Reveal the data of a payment instrument',
      description:
        'Returns the encrypted data of a specified payment instrument. These data include:\n\n- The primary account number (PAN)\n- The card verification code (CVC)\n- The expiry date\n\nYou can decrypt the data to reveal it in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PAN Reveal Webservice role',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PaymentInstrumentRevealRequestSchema)
    .output(PaymentInstrumentRevealResponseSchema),
  getPaymentInstrumentsId: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{id}',
      tags: ['Payment instruments'],
      summary: 'Get a payment instrument',
      description: 'Returns the details of a payment instrument.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(PaymentInstrumentSchema),
  patchPaymentInstrumentsId: oc
    .route({
      method: 'PATCH',
      path: '/paymentInstruments/{id}',
      tags: ['Payment instruments'],
      summary: 'Update a payment instrument',
      description:
        'Updates a payment instrument. Once a payment instrument is already active, you can only update its status. However, for cards created with **inactive** status, you can still update the balance account associated with the card.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        balanceAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
            ),
          ),
        ),
        card: v.optional(CardInfoSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'inactive', 'suspended']),
            v.description(
              'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
            ),
          ),
        ),
        statusComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
            ),
          ),
        ),
        statusReason: v.optional(
          v.pipe(
            v.picklist([
              'accountClosure',
              'damaged',
              'endOfLife',
              'expired',
              'lost',
              'other',
              'stolen',
              'suspectedFraud',
              'transactionRule',
            ]),
            v.description(
              'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
            ),
          ),
        ),
      }),
    )
    .output(UpdatePaymentInstrumentSchema),
  getPaymentInstrumentsIdNetworkTokenActivationData: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{id}/networkTokenActivationData',
      tags: ['Payment instruments'],
      summary: 'Get network token activation data',
      description: 'Get the network token activation data for a payment instrument.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(NetworkTokenActivationDataResponseSchema),
  postPaymentInstrumentsIdNetworkTokenActivationData: oc
    .route({
      method: 'POST',
      path: '/paymentInstruments/{id}/networkTokenActivationData',
      tags: ['Payment instruments'],
      summary: 'Create network token provisioning data',
      description:
        "Create provisioning data for a network token. Use the provisioning data to add a user's payment instrument to their digital wallet.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        sdkOutput: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
            ),
          ),
        ),
      }),
    )
    .output(NetworkTokenActivationDataResponseSchema),
  getPaymentInstrumentsIdNetworkTokens: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{id}/networkTokens',
      tags: ['Payment instruments'],
      summary: 'List network tokens',
      description: 'List the network tokens connected to a payment instrument.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(ListNetworkTokensResponseSchema),
  getPaymentInstrumentsIdReveal: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{id}/reveal',
      tags: ['Payment instruments'],
      summary: 'Get the PAN of a payment instrument',
      description:
        'Returns the primary account number (PAN) of a payment instrument.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/issuing/manage-access/api-credentials-web-service#api-permissions):\n\n* Balance Platform BCL PCI role',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(PaymentInstrumentRevealInfoSchema),
  getPaymentInstrumentsIdTransactionRules: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{id}/transactionRules',
      tags: ['Payment instruments'],
      summary: 'Get all transaction rules for a payment instrument',
      description: 'Returns a list of transaction rules associated with a payment instrument.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema),
  postPinsChange: oc
    .route({
      method: 'POST',
      path: '/pins/change',
      tags: ['Manage card PIN'],
      summary: 'Change a card PIN',
      description:
        'Changes the personal identification number (PIN) of a specified card.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Change Webservice role',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PinChangeRequestSchema)
    .output(PinChangeResponseSchema),
  postPinsReveal: oc
    .route({
      method: 'POST',
      path: '/pins/reveal',
      tags: ['Manage card PIN'],
      summary: 'Reveal a card PIN',
      description:
        'Returns an encrypted PIN block that contains the PIN of a specified card. You can use the decrypted data to reveal the PIN in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Reveal Webservice role',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(RevealPinRequestSchema)
    .output(RevealPinResponseSchema),
  getPublicKey: oc
    .route({
      method: 'GET',
      path: '/publicKey',
      tags: ['Manage card PIN'],
      summary: 'Get an RSA public key',
      description:
        'Get an [RSA](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) public key to encrypt or decrypt card data.\n\n You need the RSA public key to generate the `encryptedKey` required to:\n- [Change a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/change).\n- [Reveal a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/reveal).\n- [Reveal a PAN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/paymentInstruments/reveal).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ purpose: v.optional(v.string()), format: v.optional(v.string()) }))
    .output(PublicKeyResponseSchema),
  getRegisteredDevices: oc
    .route({
      method: 'GET',
      path: '/registeredDevices',
      tags: ['Manage SCA devices'],
      summary: 'Get a list of registered SCA devices',
      description:
        'Get a paginated list of the SCA devices you have currently registered for a specific payment instrument.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        paymentInstrumentId: v.string(),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(SearchRegisteredDevicesResponseSchema),
  postRegisteredDevices: oc
    .route({
      method: 'POST',
      path: '/registeredDevices',
      tags: ['Manage SCA devices'],
      summary: 'Initiate the registration of an SCA device',
      description:
        "Initiates the registration of a user's device for Strong Customer Authentication (SCA). You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nFor a successful request, the device must be eligible for SCA.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(RegisterSCARequestSchema)
    .output(RegisterSCAResponseSchema),
  postRegisteredDevicesDeviceIdAssociations: oc
    .route({
      method: 'POST',
      path: '/registeredDevices/{deviceId}/associations',
      tags: ['Manage SCA devices'],
      summary: 'Initiate an association between an SCA device and a resource',
      description:
        "Initiates an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          ),
        ),
        type: v.pipe(
          v.literal('PaymentInstrument'),
          v.description(
            'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          ),
        ),
      }),
    )
    .output(AssociationInitiateResponseSchema),
  patchRegisteredDevicesDeviceIdAssociations: oc
    .route({
      method: 'PATCH',
      path: '/registeredDevices/{deviceId}/associations',
      tags: ['Manage SCA devices'],
      summary: 'Complete an association between an SCA device and a resource',
      description:
        "Completes an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nTo complete the association, this endpoint validates the authentication data of the registered device.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        deviceId: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          ),
        ),
        strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema,
        type: v.pipe(
          v.literal('PaymentInstrument'),
          v.description(
            'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          ),
        ),
      }),
    )
    .output(AssociationFinaliseResponseSchema),
  deleteRegisteredDevicesId: oc
    .route({
      method: 'DELETE',
      path: '/registeredDevices/{id}',
      tags: ['Manage SCA devices'],
      summary: 'Delete a registration of an SCA device',
      description:
        'Deletes an SCA device from the list of registered devices of a specific payment instrument.',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(v.object({ id: v.string(), paymentInstrumentId: v.string() })),
  patchRegisteredDevicesId: oc
    .route({
      method: 'PATCH',
      path: '/registeredDevices/{id}',
      tags: ['Manage SCA devices'],
      summary: 'Complete the registration of an SCA device',
      description:
        'Completes the registration of an SCA device by validating the authentication data of the device. You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk).\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
            ),
          ),
        ),
        paymentInstrumentId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the payment instrument for which you are registering the SCA device.',
          ),
        ),
        strongCustomerAuthentication: DelegatedAuthenticationDataSchema,
      }),
    )
    .output(RegisterSCAFinalResponseSchema),
  postTransactionRules: oc
    .route({
      method: 'POST',
      path: '/transactionRules',
      tags: ['Transaction rules'],
      summary: 'Create a transaction rule',
      description:
        'Creates a [transaction rule](https://docs.adyen.com/issuing/transaction-rules). When your user makes a transaction with their Adyen-issued card, the transaction is allowed or declined based on the conditions and outcome defined in the transaction rule. You can apply the transaction rule to several cards, such as all the cards in your platform, or to a specific card. For use cases, see [examples](https://docs.adyen.com/issuing/transaction-rules/examples).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TransactionRuleInfoSchema)
    .output(TransactionRuleSchema),
  getTransactionRulesTransactionRuleId: oc
    .route({
      method: 'GET',
      path: '/transactionRules/{transactionRuleId}',
      tags: ['Transaction rules'],
      summary: 'Get a transaction rule',
      description: 'Returns the details of a transaction rule.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ transactionRuleId: v.string() }))
    .output(TransactionRuleResponseSchema),
  deleteTransactionRulesTransactionRuleId: oc
    .route({
      method: 'DELETE',
      path: '/transactionRules/{transactionRuleId}',
      tags: ['Transaction rules'],
      summary: 'Delete a transaction rule',
      description: 'Deletes a transaction rule.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ transactionRuleId: v.string() }))
    .output(TransactionRuleSchema),
  patchTransactionRulesTransactionRuleId: oc
    .route({
      method: 'PATCH',
      path: '/transactionRules/{transactionRuleId}',
      tags: ['Transaction rules'],
      summary: 'Update a transaction rule',
      description:
        'Updates a transaction rule. \n\n* To update only the status of a transaction rule, send only the `status` parameter. All other parameters not provided in the request are left unchanged.\n\n* When updating any other parameter, you need to send all existing resource parameters. If you omit a parameter in the request, that parameter is removed from the resource.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        transactionRuleId: v.string(),
        aggregationLevel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
            ),
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Your description for the transaction rule.'),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
            ),
          ),
        ),
        entityKey: TransactionRuleEntityKeySchema,
        interval: TransactionRuleIntervalSchema,
        outcomeType: v.optional(
          v.pipe(
            v.picklist(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']),
            v.description(
              'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
            ),
          ),
        ),
        overridesRule: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
            ),
          ),
        ),
        purpose: v.optional(
          v.pipe(
            v.picklist(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']),
            v.description(
              "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
            ),
          ),
        ),
        reference: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(150)),
          v.description('Your reference for the transaction rule.'),
        ),
        requestType: v.optional(
          v.pipe(
            v.picklist(['authentication', 'authorization', 'bankTransfer', 'tokenization']),
            v.description(
              'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
            ),
          ),
        ),
        ruleRestrictions: TransactionRuleRestrictionsSchema,
        score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
            ),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']),
          v.description(
            'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
          ),
        ),
      }),
    )
    .output(TransactionRuleSchema),
  postTransferRoutesCalculate: oc
    .route({
      method: 'POST',
      path: '/transferRoutes/calculate',
      tags: ['Transfer routes'],
      summary: 'Calculate transfer routes',
      description:
        'Returns available transfer routes based on a combination of transfer `country`, `currency`, `counterparty`, and `priorities`. Use this endpoint to find optimal transfer priorities and associated requirements before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TransferRouteRequestSchema)
    .output(TransferRouteResponseSchema),
  postValidateBankAccountIdentification: oc
    .route({
      method: 'POST',
      path: '/validateBankAccountIdentification',
      tags: ['Bank account validation'],
      summary: 'Validate a bank account',
      description:
        'Validates bank account identification details. You can use this endpoint to validate bank account details before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) or [create a transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments).',
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(BankAccountIdentificationValidationRequestSchema),
  getAccountHoldersIdTaxFormSummary: oc
    .route({
      method: 'GET',
      path: '/accountHolders/{id}/taxFormSummary',
      tags: ['Account holders'],
      summary: 'Get summary of tax forms for an account holder',
      description: 'Returns a summary of all tax forms for an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ id: v.string(), formType: v.string() }))
    .output(TaxFormSummaryResponseSchema),
  getBalanceAccountsBalanceAccountIdPayoutSchedules: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules',
      tags: ['Managed payout schedules'],
      summary: 'Get all managed payout schedules on a balance account',
      description:
        'Returns a list of all managed payout schedules that are configured on a balance account. You can use query parameters to filter the elements that are returned in the list.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        currency: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(BalanceAccountConfigurationsSchema),
  postBalanceAccountsBalanceAccountIdPayoutSchedules: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules',
      tags: ['Managed payout schedules'],
      summary: 'Apply a managed payout schedule to a balance account',
      description:
        'Apply a managed payout schedule to a balance account. This payout schedule is based on an existing payout schedule in your balance platform.',
      successDescription: 'OK - The request has succeeded.',
    })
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
    .output(BalanceAccountConfigurationSchema),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesId: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
      tags: ['Managed payout schedules'],
      summary: 'Get a specific managed payout schedule on a balance account',
      description: 'Returns the specified payout schedule.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(v.object({ balanceAccountId: v.string(), id: v.string() }))
    .output(BalanceAccountConfigurationSchema),
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesId: oc
    .route({
      method: 'DELETE',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
      tags: ['Managed payout schedules'],
      summary: 'Delete a managed payout schedule on a balance account',
      description: 'Delete a payout schedule applied to a balance account.',
      successStatus: 204,
      successDescription: 'OK - The request has succeeded.',
    })
    .input(v.object({ balanceAccountId: v.string(), id: v.string() })),
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesId: oc
    .route({
      method: 'PATCH',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}',
      tags: ['Managed payout schedules'],
      summary: 'Update a managed payout schedule on a balance account',
      description:
        'Update a managed payout schedule applied to a balance account. If an optional parameter is not included in the request, it remains unchanged.',
      successDescription: 'OK - The request has succeeded.',
    })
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
    .output(BalanceAccountConfigurationSchema),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutions: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/payoutSchedules/{id}/executions',
      tags: ['Managed payout schedules'],
      summary: 'View executions of a managed payout schedule',
      description:
        'View information about the executions of a managed payout schedule on the specified balance account. An execution is an attempt to make a payout according to the payout schedule. ',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        id: v.string(),
        results: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(10),
          ),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(PayoutScheduleExecutionsSchema),
  getBalanceAccountsBalanceAccountIdRecurringTopUps: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/recurringTopUps',
      tags: ['Recurring top ups'],
      summary: 'Get recurring top ups for a specific balanceAccountId',
      description:
        'View all recurring top ups configured for a specific `balanceAccountId`.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(RecurringTopUpsResultSchema),
  postBalanceAccountsBalanceAccountIdRecurringTopUps: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts/{balanceAccountId}/recurringTopUps',
      tags: ['Recurring top ups'],
      summary: 'Create recurring top up',
      description:
        'Create a recurring top up configuration.\n\nFor more information, refer to [Create recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/create-recurring-top-ups).\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        counterparty: TopUpCounterpartySchema,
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
        topUpAmount: TopUpAmountSchema,
        trigger: TriggerSchema,
      }),
    )
    .output(RecurringTopUpSchema),
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: oc
    .route({
      method: 'DELETE',
      path: '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
      tags: ['Recurring top ups'],
      summary: 'Delete a recurring top up',
      description:
        'Delete a recurring top up configuration by `topUpId`.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).\n',
      successStatus: 204,
      successDescription:
        'No Content - the request has been successfully processed, but there is no additional content.',
    })
    .input(v.object({ balanceAccountId: v.string(), topUpId: v.string() })),
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpId: oc
    .route({
      method: 'PATCH',
      path: '/balanceAccounts/{balanceAccountId}/recurringTopUps/{topUpId}',
      tags: ['Recurring top ups'],
      summary: 'Update a RecurringTopUp',
      description:
        'Update the configuration of an existing recurring top up.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).',
      successDescription: 'OK - the request has succeeded.',
    })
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
        topUpAmount: v.optional(TopUpAmountUpdateSchema),
        trigger: v.optional(TriggerUpdateSchema),
      }),
    )
    .output(RecurringTopUpSchema),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutions: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{balanceAccountId}/sweeps/{sweepId}/executions',
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'View executions of a custom payout schedule',
      description:
        'Returns a paginated list of executions of a custom payout schedule on a balance account. You can use query parameters to filter the executions that are returned in the list.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        balanceAccountId: v.string(),
        sweepId: v.string(),
        results: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(PayoutSweepExecutionsSchema),
  getBalanceAccountsIdTransferLimits: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}/transferLimits',
      tags: ['Transfer limits - balance account level'],
      summary: 'Filter and view the transfer limits',
      description:
        "Filter and view the transfer limits configured for a balance account using the balance account's unique `id` and the available query parameters.\n",
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        scope: v.optional(ScopeSchema),
        transferType: v.optional(TransferTypeSchema),
        status: v.optional(LimitStatusSchema),
      }),
    )
    .output(TransferLimitListResponseSchema),
  postBalanceAccountsIdTransferLimits: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts/{id}/transferLimits',
      tags: ['Transfer limits - balance account level'],
      summary: 'Create a transfer limit',
      description:
        'Create a transfer limit for your balance account using the unique `id` of your balance account.\n',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        amount: AmountSchema,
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
        scaInformation: v.optional(CreateScaInformationSchema),
        scope: ScopeSchema,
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
        transferType: TransferTypeSchema,
      }),
    )
    .output(TransferLimitSchema),
  postBalanceAccountsIdTransferLimitsApprove: oc
    .route({
      method: 'POST',
      path: '/balanceAccounts/{id}/transferLimits/approve',
      tags: ['Transfer limits - balance account level'],
      summary: 'Approve pending transfer limits',
      description: 'Approve transfer limits that are pending SCA authentication.\n',
      successStatus: 204,
      successDescription: 'No Content - The request has succeeded.',
    })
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
    ),
  getBalanceAccountsIdTransferLimitsCurrent: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}/transferLimits/current',
      tags: ['Transfer limits - balance account level'],
      summary: 'Get all current transfer limits',
      description:
        'Get all transfer limits that currently apply to a balance account using the unique `id` of the balance account.\n',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        scope: v.optional(ScopeSchema),
        transferType: v.optional(TransferTypeSchema),
      }),
    )
    .output(TransferLimitListResponseSchema),
  getBalanceAccountsIdTransferLimitsTransferLimitId: oc
    .route({
      method: 'GET',
      path: '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
      tags: ['Transfer limits - balance account level'],
      summary: 'Get the details of a transfer limit',
      description: 'Get the details of a transfer limit using its unique `transferLimitId`.\n',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .output(TransferLimitSchema),
  deleteBalanceAccountsIdTransferLimitsTransferLimitId: oc
    .route({
      method: 'DELETE',
      path: '/balanceAccounts/{id}/transferLimits/{transferLimitId}',
      tags: ['Transfer limits - balance account level'],
      summary: 'Delete a scheduled or pending transfer limit',
      description:
        'Delete a scheduled or pending transfer limit using its unique `transferLimitId`. You cannot delete an active limit.\n',
      successStatus: 204,
      successDescription: 'No Content - The request has succeeded.',
    })
    .input(v.object({ id: v.string(), transferLimitId: v.string() })),
  getBalancePlatformsBalancePlatformIdPayoutSchedules: oc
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
      v.object({
        balancePlatformId: v.string(),
        countryCode: v.optional(v.string()),
        currency: v.optional(v.string()),
      }),
    )
    .output(BalancePlatformConfigurationsSchema),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesId: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{balancePlatformId}/payoutSchedules/{id}',
      tags: ['Managed payout schedules'],
      summary: 'Get a specific managed payout schedule on your balance platform',
      description:
        'Returns the specified managed payout schedule configured on your balance platform.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(v.object({ balancePlatformId: v.string(), id: v.string() }))
    .output(BalancePlatformConfigurationSchema),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings',
      tags: ['Balances'],
      summary: 'Get all balance webhook settings',
      description:
        'Returns all balance webhook settings configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(v.object({ balancePlatformId: v.string(), webhookId: v.string() }))
    .output(WebhookSettingsSchema),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: oc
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
        target: TargetSchema,
        type: v.pipe(
          v.literal('balance'),
          v.description('The type of the webhook you are configuring. Set to **balance**.'),
        ),
      }),
    )
    .output(WebhookSettingSchema),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{balancePlatformId}/webhooks/{webhookId}/settings/{settingId}',
      tags: ['Balances'],
      summary: 'Get a balance webhook setting by id',
      description:
        'Returns the details of a specific balance webhook setting configured for triggering [balance webhooks](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      v.object({ balancePlatformId: v.string(), webhookId: v.string(), settingId: v.string() }),
    )
    .output(WebhookSettingSchema),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: oc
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
    .input(
      v.object({ balancePlatformId: v.string(), webhookId: v.string(), settingId: v.string() }),
    ),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: oc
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
        target: v.optional(TargetUpdateSchema),
        type: v.optional(
          v.pipe(
            v.literal('balance'),
            v.description('The type of the webhook you are configuring. Set to **balance**.'),
          ),
        ),
      }),
    )
    .output(WebhookSettingSchema),
  getBalancePlatformsIdTransferLimits: oc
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
      v.object({
        id: v.string(),
        scope: v.optional(ScopeSchema),
        transferType: v.optional(TransferTypeSchema),
        status: v.optional(LimitStatusSchema),
      }),
    )
    .output(TransferLimitListResponseSchema),
  postBalancePlatformsIdTransferLimits: oc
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
      v.object({
        id: v.string(),
        amount: AmountSchema,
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
        scaInformation: v.optional(CreateScaInformationSchema),
        scope: ScopeSchema,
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
        transferType: TransferTypeSchema,
      }),
    )
    .output(TransferLimitSchema),
  getBalancePlatformsIdTransferLimitsTransferLimitId: oc
    .route({
      method: 'GET',
      path: '/balancePlatforms/{id}/transferLimits/{transferLimitId}',
      tags: ['Transfer limits - balance platform level'],
      summary: 'Get the details of a transfer limit',
      description: 'Get the details of a transfer limit using its unique `transferLimitId`.\n',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(v.object({ id: v.string(), transferLimitId: v.string() }))
    .output(TransferLimitSchema),
  deleteBalancePlatformsIdTransferLimitsTransferLimitId: oc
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
    .input(v.object({ id: v.string(), transferLimitId: v.string() })),
  getMandates: oc
    .route({
      method: 'GET',
      path: '/mandates',
      tags: ['Direct debit mandates'],
      summary: 'Get a list of mandates',
      description:
        'Returns a list of all [direct debit mandates](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) created for a business account.',
      successDescription: 'OK - The request has succeeded',
    })
    .input(
      v.object({
        balanceAccountId: v.optional(v.string()),
        paymentInstrumentId: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListMandatesResponseSchema),
  getMandatesMandateId: oc
    .route({
      method: 'GET',
      path: '/mandates/{mandateId}',
      tags: ['Direct debit mandates'],
      summary: 'Get a specific mandate',
      description:
        'Returns the details of the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      successDescription: 'OK - The request has succeeded',
    })
    .input(v.object({ mandateId: v.string() }))
    .output(MandateSchema),
  patchMandatesMandateId: oc
    .route({
      method: 'PATCH',
      path: '/mandates/{mandateId}',
      tags: ['Direct debit mandates'],
      summary: 'Amend a mandate',
      description:
        'Amend the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      successStatus: 202,
      successDescription: 'Accepted - The request has been accepted',
    })
    .input(
      v.object({
        mandateId: v.string(),
        paymentInstrumentId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the payment instrument linked to the mandate.'),
          ),
        ),
      }),
    ),
  postMandatesMandateIdCancel: oc
    .route({
      method: 'POST',
      path: '/mandates/{mandateId}/cancel',
      tags: ['Direct debit mandates'],
      summary: 'Cancel a mandate',
      description:
        'Cancel a specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      successStatus: 202,
      successDescription: 'Accepted - The request has been accepted',
    })
    .input(v.object({ mandateId: v.string() })),
  getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers: oc
    .route({
      method: 'GET',
      path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
      tags: ['Authorized card users'],
      summary: 'Get authorized users for a card.',
      description: 'Returns the authorized users for a card.',
      successDescription: 'Successful operation',
    })
    .input(v.object({ paymentInstrumentId: v.string() }))
    .output(AuthorisedCardUsersSchema),
  postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers: oc
    .route({
      method: 'POST',
      path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
      tags: ['Authorized card users'],
      summary: 'Create authorized users for a card.',
      description:
        'Assigns authorized users to a card. Users must have the **authorisedPaymentInstrumentUser** capability to be able to use the card.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        paymentInstrumentId: v.string(),
        legalEntityIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
            ),
          ),
        ),
      }),
    ),
  deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers: oc
    .route({
      method: 'DELETE',
      path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
      tags: ['Authorized card users'],
      summary: 'Delete the authorized users for a card.',
      description: 'Deletes the list of authorized users assigned to a card.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(v.object({ paymentInstrumentId: v.string() })),
  patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsers: oc
    .route({
      method: 'PATCH',
      path: '/paymentInstruments/{paymentInstrumentId}/authorisedCardUsers',
      tags: ['Authorized card users'],
      summary: 'Update the authorized users for a card.',
      description:
        'Updates the list of authorized users for a card.\n\n>This request replaces all existing authorized users for the card.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        paymentInstrumentId: v.string(),
        legalEntityIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
            ),
          ),
        ),
      }),
    ),
  getScaAssociations: oc
    .route({
      method: 'GET',
      path: '/scaAssociations',
      tags: ['SCA association management'],
      summary: 'Get a list of devices associated with an entity',
      description: 'Returns a paginated list of the SCA devices associated with a specific entity.',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(
      v.object({
        entityType: ScaEntityTypeSchema,
        entityId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ListAssociationsResponseSchema),
  deleteScaAssociations: oc
    .route({
      method: 'DELETE',
      path: '/scaAssociations',
      tags: ['SCA association management'],
      summary: 'Delete association to devices',
      description: 'Deletes one or more SCA associations for a device.',
      successStatus: 204,
      successDescription: 'No Content - Successful association deletion.',
    })
    .input(RemoveAssociationRequestSchema),
  patchScaAssociations: oc
    .route({
      method: 'PATCH',
      path: '/scaAssociations',
      tags: ['SCA association management'],
      summary: 'Approve a pending approval association',
      description: 'Approves a previously created association that is in a pending state.',
      successDescription: 'OK - Successful approval',
    })
    .input(ApproveAssociationRequestSchema)
    .output(ApproveAssociationResponseSchema),
  postScaDevices: oc
    .route({
      method: 'POST',
      path: '/scaDevices',
      tags: ['SCA device management'],
      summary: 'Begin SCA device registration',
      description:
        'Begins the registration process for a new Strong Customer Authentication (SCA) device.',
      successStatus: 201,
      successDescription:
        "Created - A device resource is created. The initial step of registration is complete, but the device isn't ready for use.",
    })
    .input(BeginScaDeviceRegistrationRequestSchema)
    .output(BeginScaDeviceRegistrationResponseSchema),
  deleteScaDevicesDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/scaDevices/{deviceId}',
      tags: ['SCA device management'],
      summary: 'Delete an SCA device',
      description: 'Deletes a Strong Customer Authentication (SCA) device.',
      successStatus: 204,
      successDescription: 'No Content - The device was deleted successfully.',
    })
    .input(v.object({ deviceId: v.pipe(v.string(), v.codePoints(30)) })),
  patchScaDevicesDeviceId: oc
    .route({
      method: 'PATCH',
      path: '/scaDevices/{deviceId}',
      tags: ['SCA device management'],
      summary: 'Finish registration process for a SCA device',
      description:
        'Finishes the registration process for a new Strong Customer Authentication (SCA) device.',
      successDescription: 'OK - Device registration was completed successfully.',
    })
    .input(
      v.object({
        deviceId: v.pipe(v.string(), v.codePoints(30)),
        sdkOutput: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20000)),
          v.description(
            "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
          ),
        ),
      }),
    )
    .output(FinishScaDeviceRegistrationResponseSchema),
  postScaDevicesDeviceIdScaAssociations: oc
    .route({
      method: 'POST',
      path: '/scaDevices/{deviceId}/scaAssociations',
      tags: ['SCA device management'],
      summary: 'Create a new SCA association for a device',
      description:
        'Creates an association between an SCA-enabled device and an entity, such as an account holder. This action does not guarantee the association is immediately ready for use; its status may be `pendingApproval` if the account holder has existing devices. If the entity is configured to allow only a single associated device and single-device replacement is enabled for your account, the new association immediately replaces the existing one: its status is `active` and the previously associated device is no longer associated.',
      successStatus: 201,
      successDescription: 'Created - Association created.',
    })
    .input(
      v.object({
        deviceId: v.pipe(v.string(), v.codePoints(30)),
        entities: v.pipe(
          v.pipe(v.array(ScaEntitySchema), v.minLength(0), v.maxLength(5)),
          v.description('The list of entities to be associated.'),
        ),
      }),
    )
    .output(SubmitScaAssociationResponseSchema),
}
