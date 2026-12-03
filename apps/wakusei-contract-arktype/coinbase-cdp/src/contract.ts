import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AcceptanceDisbursementFailedEventSchema,
  AcceptanceDisbursementPendingEventSchema,
  AcceptanceDisbursementSucceededEventSchema,
  AcceptanceMandateApprovalFailedEventSchema,
  AcceptanceMandateApprovalInitiatedEventSchema,
  AcceptanceMandateApprovalSucceededEventSchema,
  AcceptanceMandateCanceledEventSchema,
  AcceptanceMandateCreatedEventSchema,
  AcceptanceMandateRevocationFailedEventSchema,
  AcceptanceMandateRevocationInitiatedEventSchema,
  AcceptanceMandateRevocationSucceededEventSchema,
  AcceptancePaymentSessionAuthorizationFailedEventSchema,
  AcceptancePaymentSessionAuthorizationPendingEventSchema,
  AcceptancePaymentSessionAuthorizationSucceededEventSchema,
  AcceptancePaymentSessionCanceledEventSchema,
  AcceptancePaymentSessionCaptureFailedEventSchema,
  AcceptancePaymentSessionCapturePendingEventSchema,
  AcceptancePaymentSessionCaptureSucceededEventSchema,
  AcceptancePaymentSessionCreatedEventSchema,
  AcceptancePaymentSessionRefundFailedEventSchema,
  AcceptancePaymentSessionRefundPendingEventSchema,
  AcceptancePaymentSessionRefundSucceededEventSchema,
  AcceptancePaymentSessionVoidFailedEventSchema,
  AcceptancePaymentSessionVoidPendingEventSchema,
  AcceptancePaymentSessionVoidSucceededEventSchema,
  AcceptanceTopUpLinkCreatedEventSchema,
  AcceptanceTopUpLinkFundsAddedEventSchema,
  AccountIdSchema,
  AccountPolicyIdSchema,
  AccountPolicySchema,
  AccountSchema,
  AccountTokenAddressesResponseSchema,
  AccountTypeSchema,
  AppliedAccountPolicySchema,
  ApprovalIdSchema,
  ApprovalSchema,
  AssetSchema,
  AuthenticationMethodsSchema,
  AuthorizationIdSchema,
  AuthorizationSchema,
  BalanceSchema,
  BalancesSchema,
  BlockchainAddressSchema,
  BorrowPositionSchema,
  BorrowProductIdSchema,
  BorrowProductNetworkSchema,
  BorrowProductProtocolSchema,
  BorrowProductSchema,
  CapabilityNameSchema,
  CaptureIdSchema,
  CaptureSchema,
  CountryCodeSchema,
  CreateAccountRequestSchema,
  CreateCustomerRequestSchema,
  CreateDepositDestinationRequestSchema,
  CreateDisbursementRequestSchema,
  CreateMandateRequestSchema,
  CreateOnrampMobileSessionRequestSchema,
  CreatePaymentSessionRequestSchema,
  CreateSwapQuoteResponseWrapperSchema,
  CreateTopUpLinkRequestSchema,
  CustomerIdSchema,
  CustomerSchema,
  CustomerTypeSchema,
  CustomersCapabilityChangedEventSchema,
  CustomersCustomerDeletedEventSchema,
  CustomersRequirementChangedEventSchema,
  DepositDestinationIdSchema,
  DepositDestinationSchema,
  DepositDestinationStatusSchema,
  DepositDestinationTypeSchema,
  DepositTravelRuleBeneficiarySchema,
  DepositTravelRuleOriginatorSchema,
  DepositTravelRuleResponseSchema,
  DisbursementIdSchema,
  DisbursementSchema,
  EIP712DomainSchema,
  EIP712MessageSchema,
  EIP712TypesSchema,
  EmailSchema,
  EndUserEvmAccountSchema,
  EndUserEvmSmartAccountSchema,
  EndUserSchema,
  EndUserSolanaAccountSchema,
  EoaVaultDepositResponseSchema,
  EoaVaultRedeemFeesResponseSchema,
  EoaVaultWithdrawResponseSchema,
  EventTypeSchema,
  EvmAccountSchema,
  EvmCallSchema,
  EvmEip7702DelegationNetworkSchema,
  EvmEip7702DelegationOperationSchema,
  EvmSmartAccountSchema,
  EvmSwapsNetworkSchema,
  EvmUserOperationNetworkSchema,
  EvmUserOperationSchema,
  ExternalReferenceIdSchema,
  FromAmountSchema,
  FromTokenSchema,
  GasPriceSchema,
  GetSwapPriceResponseWrapperSchema,
  HealthMaintenanceCanceledEventSchema,
  HealthMaintenanceCompletedEventSchema,
  HealthMaintenanceScheduledEventSchema,
  HealthMaintenanceStartedEventSchema,
  HealthStatusUpdatedEventSchema,
  InitiateOnrampVerificationRequestSchema,
  IosAttestationChallengeSchema,
  IosAttestationRegistrationRequestSchema,
  IosAttestationRegistrationResponseSchema,
  IsIntermediarySchema,
  LendPositionSchema,
  ListEvmTokenBalancesNetworkSchema,
  ListResponseSchema,
  ListSolanaTokenBalancesNetworkSchema,
  MandateIdSchema,
  MandateSchema,
  MandateStatusSchema,
  MetadataSchema,
  OAuth2ProviderTypeSchema,
  OfframpTransactionCreatedEventSchema,
  OfframpTransactionFailedEventSchema,
  OfframpTransactionSuccessEventSchema,
  OfframpTransactionUpdatedEventSchema,
  OnchainActivityDetectedEventSchema,
  OnchainDataQuerySchema,
  OnchainDataResultSchema,
  OnchainDataSchemaResponseSchema,
  OnchainSignedPayloadSchema,
  OnrampLimitUpgradeEmbeddedResponseSchema,
  OnrampLimitUpgradeOptionSchema,
  OnrampLimitUpgradeRequestSchema,
  OnrampMobileChallengeSchema,
  OnrampOrderPaymentMethodTypeIdSchema,
  OnrampOrderSchema,
  OnrampPaymentLinkSchema,
  OnrampQuoteSchema,
  OnrampSessionRequestSchema,
  OnrampSessionSchema,
  OnrampTransactionCreatedEventSchema,
  OnrampTransactionFailedEventSchema,
  OnrampTransactionSuccessEventSchema,
  OnrampTransactionUpdatedEventSchema,
  OnrampUserAuthTokenSchema,
  OnrampUserIdTypeSchema,
  OnrampUserLimitSchema,
  OnrampVerificationConfirmationSchema,
  OnrampVerificationIdSchema,
  OnrampVerificationInitiationSchema,
  OperationCustomerDisplaySchema,
  PaymasterContextSchema,
  PaymentActionStatusSchema,
  PaymentMethodIdSchema,
  PaymentMethodsPaymentMethodSchema,
  PaymentSessionIdSchema,
  PaymentSessionSchema,
  PaymentSourceNetworkSchema,
  PaymentsDepositDestinationsActivatedEventSchema,
  PaymentsDepositDestinationsDeactivatedEventSchema,
  PaymentsDepositDestinationsInitiatedEventSchema,
  PaymentsTransfersCompletedEventSchema,
  PaymentsTransfersExpiredEventSchema,
  PaymentsTransfersFailedEventSchema,
  PaymentsTransfersProcessingEventSchema,
  PaymentsTransfersQuotedEventSchema,
  PaymentsTransfersTravelRuleCompletedEventSchema,
  PaymentsTransfersTravelRuleIncompleteEventSchema,
  PhoneNumberSchema,
  PolicyGroupTypeSchema,
  PolicyRulesSchema,
  PolicySchema,
  PolicySimulationResultSchema,
  PositiveDecimalSchema,
  RefundIdSchema,
  RefundSchema,
  RefundSourceSchema,
  RequirementsMapSchema,
  RevocationIdSchema,
  RevocationSchema,
  SignerAddressSchema,
  SlippageBpsSchema,
  SmartAccountVaultDepositResponseSchema,
  SmartAccountVaultRedeemFeesResponseSchema,
  SmartAccountVaultWithdrawResponseSchema,
  SolanaAccountSchema,
  SolanaTokenBalanceSchema,
  SpendPermissionNetworkSchema,
  SpendPermissionResponseObjectSchema,
  TakerSchema,
  ToTokenSchema,
  TokenBalanceSchema,
  TopUpLinkSchema,
  TransferRequestSchema,
  TransferSchema,
  TransferStatusSchema,
  UrlSchema,
  VaultIdSchema,
  VaultSchema,
  VoidIdSchema,
  VoidSchema,
  WalletActivityDetectedEventSchema,
  WalletActivityMultiEventSchema,
  WalletAuthorizationOptionsResponseSchema,
  WalletDelegationCreatedEventSchema,
  WalletDelegationRevokedEventSchema,
  WalletHashSignedEventSchema,
  WalletMandateApprovalOptionsResponseSchema,
  WalletMandateRevocationOptionsResponseSchema,
  WalletMessageSignedEventSchema,
  WalletTransactionBroadcastEventSchema,
  WalletTransactionConfirmedEventSchema,
  WalletTransactionCreatedEventSchema,
  WalletTransactionFailedEventSchema,
  WalletTransactionPendingEventSchema,
  WalletTransactionReplacedEventSchema,
  WalletTransactionSignedEventSchema,
  WalletTypedDataSignedEventSchema,
  WebhookDeliveryListResponseSchema,
  WebhookDeliveryResponseSchema,
  WebhookDescriptionSchema,
  WebhookEventListResponseSchema,
  WebhookMatchListResponseSchema,
  WebhookMatchResponseSchema,
  WebhookMatchStatusSchema,
  WebhookMetadataSchema,
  WebhookRequestLabelsSchema,
  WebhookSubscriptionListResponseSchema,
  WebhookSubscriptionRequestSchema,
  WebhookSubscriptionResponseSchema,
  WebhookTargetSchema,
  X402BundleResponseSchema,
  X402BundlesResponseSchema,
  X402DiscoveryMerchantResponseSchema,
  X402DiscoveryResourcesResponseSchema,
  X402McpRequestSchema,
  X402McpResponseSchema,
  X402PaymentPayloadSchema,
  X402PaymentRequiredSchema,
  X402PaymentRequirementsSchema,
  X402SearchResourcesResponseSchema,
  X402SettleErrorReasonSchema,
  X402SupportedPaymentKindSchema,
  X402ValidateRequestSchema,
  X402ValidateResponseSchema,
  X402VerifyInvalidReasonSchema,
  X402VersionSchema,
} from './components'

export const contract = {
  getV2Accounts: oc
    .route({
      method: 'GET',
      path: '/v2/accounts',
      tags: ['Accounts'],
      summary: 'List accounts',
      description:
        'List all accounts. The API will return all accounts that the API Key has Permissions to access. You can filter the results by using query parameters, which will be treated as a single conjunction (i.e. AND). Results are sorted by creation date in descending order (newest first).',
      successDescription: 'Successfully listed accounts.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'owner?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(
                  /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                )
                .describe(
                  'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
                ),
            ).array(),
          ),
        ),
        'type?': AccountTypeSchema,
      }),
    )
    .output(
      type(type({ accounts: type(AccountSchema).array().describe('The list of accounts.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2Accounts: oc
    .route({
      method: 'POST',
      path: '/v2/accounts',
      tags: ['Accounts'],
      summary: 'Create account',
      description:
        "Create an account. Two ownership modes are supported:\n\n- **Entity-owned**: when `owner` is omitted, the account is owned by the\n  Entity making the request. Returns an account with `owner: entity_<uuid>`.\n  Omit `compliance`; it has no effect for Entity-owned accounts.\n\n- **Customer-owned**: pass a Customer ID as `owner`\n  (e.g. `customer_af2937b0-9846-4fe7-bfe9-ccc22d935114`). The Customer\n  must have the `custodyCrypto`, `custodyFiat`, and `custodyStablecoin`\n  capabilities enabled, otherwise the request is rejected with\n  `customer_not_authorized` (HTTP 403). `compliance.requesterIpAddress`\n  is required; use the IP address of the end-customer who initiated the\n  request (not the partner server's IP).",
      successDescription: 'Successfully created account.',
    })
    .input(CreateAccountRequestSchema)
    .output(AccountSchema),
  getV2AccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/accounts/{accountId}',
      tags: ['Accounts'],
      summary: 'Get account',
      description: 'Get an account by its ID.',
      successDescription: 'Successfully got account.',
    })
    .input(type({ accountId: AccountIdSchema }))
    .output(AccountSchema),
  getV2AccountsAccountIdPolicy: oc
    .route({
      method: 'GET',
      path: '/v2/accounts/{accountId}/policy',
      tags: ['Accounts'],
      summary: 'Get account policy',
      description:
        'Returns the account-scoped policy applied to an account. `accountPolicyId` is omitted when no policy is applied.',
      successDescription: 'Successfully got account policy.',
    })
    .input(type({ accountId: AccountIdSchema }))
    .output(AppliedAccountPolicySchema),
  putV2AccountsAccountIdPolicy: oc
    .route({
      method: 'PUT',
      path: '/v2/accounts/{accountId}/policy',
      tags: ['Accounts'],
      summary: 'Update account policy',
      description:
        "Applies an account-scoped policy to an account. An account can have at most one policy at a time, so applying a policy replaces any policy already applied to the account. One policy can be applied to many accounts. To remove the account's policy, use `deleteAccountPolicy`.",
      successDescription: 'Successfully updated account policy.',
    })
    .input(type({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema }))
    .output(AccountPolicySchema),
  deleteV2AccountsAccountIdPolicy: oc
    .route({
      method: 'DELETE',
      path: '/v2/accounts/{accountId}/policy',
      tags: ['Accounts'],
      summary: 'Delete account policy',
      description:
        'Removes the account-scoped policy applied to an account. The account is no longer governed by an account policy. The policy itself is not deleted and remains applied to other accounts. This operation is idempotent: removing the policy from an account that has no policy applied succeeds.',
      successStatus: 204,
      successDescription: "Successfully removed the account's policy.",
    })
    .input(type({ accountId: AccountIdSchema })),
  getV2AccountsAccountIdBalances: oc
    .route({
      method: 'GET',
      path: '/v2/accounts/{accountId}/balances',
      tags: ['Accounts'],
      summary: 'List balances for account',
      description:
        'List the balances for an account. Results are sorted by native-fiat equivalent balance in descending order.',
      successDescription: 'Successfully listed balances.',
    })
    .input(
      type({
        accountId: AccountIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(type(BalancesSchema).and(ListResponseSchema)),
  getV2AccountsAccountIdBalancesAsset: oc
    .route({
      method: 'GET',
      path: '/v2/accounts/{accountId}/balances/{asset}',
      tags: ['Accounts'],
      summary: 'Get balance for account',
      description: 'Get the balance for an account by asset.',
      successDescription: 'Successfully got balance.',
    })
    .input(type({ accountId: AccountIdSchema, asset: AssetSchema }))
    .output(BalanceSchema),
  getV2Customers: oc
    .route({
      method: 'GET',
      path: '/v2/customers',
      tags: ['Customers'],
      summary: 'List customers',
      description:
        'List all customers. The API will return all customers that the API Key has\npermissions to access. Results are not returned in any guaranteed order.\n',
      successDescription: 'Successfully listed customers.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({ customers: type(CustomerSchema).array().describe('The list of customers.') }),
      ).and(ListResponseSchema),
    ),
  postV2Customers: oc
    .route({
      method: 'POST',
      path: '/v2/customers',
      tags: ['Customers'],
      summary: 'Create a customer',
      description:
        'Create a new customer record. You can optionally request capabilities\nand submit verification requirements in the same request.\n\nThis endpoint supports creating a customer with:\n- Minimal data (customer type only)\n- Capability requests\n- KYC data submission\n- Combined request for capability and required info for verification\n',
      successStatus: 201,
      successDescription: 'Customer created successfully.',
    })
    .input(CreateCustomerRequestSchema)
    .output(CustomerSchema),
  getV2CustomersRequirements: oc
    .route({
      method: 'GET',
      path: '/v2/customers/requirements',
      tags: ['Customers'],
      summary: 'Get customer requirements',
      description:
        'Preview the requirements a hypothetical customer of the given\n`customerType` and jurisdiction would need to satisfy to enable the\nrequested `capabilities`, without creating a customer record.\nPartner onboarding UIs can use this to render the collection flow\nbefore any customer state exists.\n\nThe response is a `RequirementsMap`. Each field the requested\ncapabilities still need is `due`. Terms of Service versions that\nstill need acceptance appear on the `tos` key.\n\nOnly `customerType: individual` customers resident in or citizens\nof the US are currently supported; every other combination returns\n`400 invalid_request`.\n',
      successDescription: 'Successfully previewed requirements.',
    })
    .input(
      type({
        customerType: CustomerTypeSchema,
        capabilities: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CapabilityNameSchema).array()).and(type('unknown[] >= 1')),
        ),
        'countryCode?': CountryCodeSchema,
        'citizenship?': CountryCodeSchema,
      }),
    )
    .output(RequirementsMapSchema),
  getV2CustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}',
      tags: ['Customers'],
      summary: 'Get a customer',
      description: 'Get a customer by their ID. Returns the full customer object.\n',
      successDescription: 'Successfully retrieved customer.',
    })
    .input(type({ customerId: CustomerIdSchema }))
    .output(CustomerSchema),
  putV2CustomersCustomerId: oc
    .route({
      method: 'PUT',
      path: '/v2/customers/{customerId}',
      tags: ['Customers'],
      summary: 'Update a customer',
      description:
        'Update customer information and/or request capability changes.\nThis endpoint supports partial updates. Provide only the fields you wish to change.\n',
      successDescription: 'Successfully updated customer.',
    })
    .input(type({ customerId: CustomerIdSchema }))
    .output(CustomerSchema),
  deleteV2CustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customerId}',
      tags: ['Customers'],
      summary: 'Delete a customer',
      description:
        "Initiates deletion of the customer and all associated data. This operation\nis idempotent — repeated calls for an already-deleted customer return 204.\nA 404 is returned only when no customer with the given ID exists for the\ncaller's entity.\n",
      successStatus: 204,
      successDescription: 'Customer deletion initiated successfully.',
    })
    .input(type({ customerId: CustomerIdSchema })),
  getV2DepositDestinations: oc
    .route({
      method: 'GET',
      path: '/v2/deposit-destinations',
      tags: ['Deposit Destinations'],
      summary: 'List deposit destinations',
      description:
        'List deposit destinations. You can optionally filter the results by type, account ID, network, cryptocurrency address, or status. Results are sorted by creation date in descending order (newest first).',
      successDescription: 'Successfully listed deposit destinations.',
    })
    .input(
      type({
        'accountId?': AccountIdSchema,
        'address?': type('string').describe(
          'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
        ),
        'type?': DepositDestinationTypeSchema,
        'network?': type('string').describe(
          'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
        ),
        'status?': DepositDestinationStatusSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          depositDestinations: type(DepositDestinationSchema)
            .array()
            .describe('The list of deposit destinations.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2DepositDestinations: oc
    .route({
      method: 'POST',
      path: '/v2/deposit-destinations',
      tags: ['Deposit Destinations'],
      summary: 'Create deposit destination',
      description:
        "Create a new deposit destination for an account. Two types are supported:\n\n- `crypto` (public): provisions a cryptocurrency address on the requested\n  network. The returned `crypto.address` is the deposit address; funds\n  sent to it are credited to the `target` account in the specified asset.\n  For Customer-owned accounts, the Customer must have the `custodyCrypto`\n  and `custodyStablecoin` capabilities enabled.\n\n\n- `fiat` (private-beta): provisions a bank\n  account at a CDP banking partner. The server picks the account type\n  (e.g. `us_bank`) and supported payment rails based on the account's\n  eligibility; pass `fiat.paymentRail` to influence partner selection.\n  The returned `fiat` object contains the bank account details the\n  depositor needs to send funds. For Customer-owned accounts, the Customer\n  must have the `custodyFiat` capability enabled, plus target-specific\n  capabilities: `custodyStablecoin` and `tradeStablecoin` for a stablecoin\n  account target (plus `transferStablecoin` for a stablecoin onchain\n  address target), or the `custodyCrypto`/`tradeCrypto`/`transferCrypto`\n  equivalents for a crypto target. A fiat asset cannot be an onchain\n  target. Requires account enablement — contact your Coinbase\n  representative for access. Fields and behavior may change before general\n  availability.\n\n\nFor Customer-owned accounts not authorized for the required capabilities,\nthe request is rejected with `customer_not_authorized` (HTTP 403).\n\n\nThe created destination's `status` starts as `pending` for fiat (it\nbecomes `active` once the partner provisioning callback completes) and\n`active` for crypto.",
      successStatus: 201,
      successDescription: 'Successfully created deposit destination.',
    })
    .input(CreateDepositDestinationRequestSchema)
    .output(DepositDestinationSchema),
  getV2DepositDestinationsDepositDestinationId: oc
    .route({
      method: 'GET',
      path: '/v2/deposit-destinations/{depositDestinationId}',
      tags: ['Deposit Destinations'],
      summary: 'Get deposit destination',
      description: 'Get a specific deposit destination by its ID.',
      successDescription: 'Successfully retrieved deposit destination.',
    })
    .input(type({ depositDestinationId: DepositDestinationIdSchema }))
    .output(DepositDestinationSchema),
  getV2Transfers: oc
    .route({
      method: 'GET',
      path: '/v2/transfers',
      tags: ['Transfers'],
      summary: 'List transfers',
      description:
        'List transfers for your organization. Use this to view and monitor your transfer activity.\n\n**Sorting**: Results are sorted by creation time in descending order (newest first). Transfers with the same creation time are returned in a consistent order across pages.\n\n**Status Filtering**: Filter by specific status to efficiently manage transfers:\n* `?status=processing` - Monitor active transfers.\n* `?status=quoted` - Find transfers awaiting execution.\n* `?status=failed` - Review failed transfers for troubleshooting.\n* `?status=completed` - Find completed transfers.\n\n**Account Filtering**: Filter by account ID to find transfers involving a specific account:\n* `?accountId=<ID>` - All transfers where the account is either source or target (OR semantics).\n* `?sourceAccountId=<ID>` - Only transfers where the account is the source (outbound).\n* `?targetAccountId=<ID>` - Only transfers where the account is the target (inbound).\nProviding `accountId` together with `sourceAccountId`, `targetAccountId`, `sourceAddress`, `targetAddress`, or `targetEmail` is a validation error and returns HTTP 400.\n\n**Date Range Filtering**: Filter by creation or last-updated time for reconciliation:\n* `?createdAfter=2026-01-01T00:00:00Z&createdBefore=2026-01-31T23:59:59Z` - Transfers created within a date range.\n* `?updatedAfter=2026-01-01T00:00:00Z` - Transfers updated since a given time. Useful for incremental sync.\n\n**Asset Filtering**: Filter by source or target asset symbol:\n* `?sourceAsset=usd` - Transfers funded from a USD account.\n* `?targetAsset=usdc` - Transfers delivering USDC to the target.\nSupported asset symbols include `usdc`, `eurc`, `usd`, and `eur`.\n\n**Other Filters**:\n* `?sourceAddress=0x...` - Transfers from a specific on-chain source address.\n* `?targetAddress=0x...` - Transfers to a specific on-chain destination address.\n* `?targetEmail=user@example.com` - Transfers to a specific email recipient.\n* `?transferId=transfer_...` - Look up a single transfer by ID; bypasses pagination.\n\n**Filter Combinations**: The following combinations are validation errors and return HTTP 400:\n* `accountId` with any of `sourceAccountId`, `targetAccountId`, `sourceAddress`, `targetAddress`, or `targetEmail`.\n* `sourceAccountId` with `sourceAddress`.\n* More than one of `targetAccountId`, `targetAddress`, and `targetEmail`.\n* `transferId` with any other filter. Pagination parameters are permitted.',
      successDescription: 'Successfully listed transfers.',
    })
    .input(
      type({
        'status?': TransferStatusSchema,
        'accountId?': AccountIdSchema,
        'sourceAccountId?': AccountIdSchema,
        'targetAccountId?': AccountIdSchema,
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sourceAsset?': type('string'),
        'targetAsset?': type('string'),
        'sourceAddress?': BlockchainAddressSchema,
        'targetAddress?': BlockchainAddressSchema,
        'targetEmail?': EmailSchema,
        'transferId?': type('string').and(/^transfer_[a-f0-9\-]{36}$/),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({ transfers: type(TransferSchema).array().describe('The list of transfers.') }),
      ).and(ListResponseSchema),
    ),
  postV2Transfers: oc
    .route({
      method: 'POST',
      path: '/v2/transfers',
      tags: ['Transfers'],
      summary: 'Create transfer',
      description:
        'Create a new transfer to move funds from a source to a target.\nAll transfers first transition to `quoted`. If `execute: false`, the transfer stays quoted until you call `/v2/transfers/{transferId}/execute`.\nIf `execute: true`, quoted status emits momentarily before the transfer moves to `processing`, where execution proceeds. Subscribe to the transfers webhook to follow progress in real time instead of polling.',
      successDescription: 'Successfully created transfer.',
    })
    .input(TransferRequestSchema)
    .output(TransferSchema),
  getV2TransfersTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/transfers/{transferId}',
      tags: ['Transfers'],
      summary: 'Get transfer',
      description: 'Get a transfer by its ID.',
      successDescription: 'Successfully got transfer.',
    })
    .input(type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) }))
    .output(TransferSchema),
  postV2TransfersTransferIdExecute: oc
    .route({
      method: 'POST',
      path: '/v2/transfers/{transferId}/execute',
      tags: ['Transfers'],
      summary: 'Execute transfer',
      description: 'Executes a transfer which was created using the Create a transfer endpoint.',
      successDescription: 'Successfully committed a transfer.',
    })
    .input(type({ transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/) }))
    .output(TransferSchema),
  postV2TransfersTransferIdTravelRule: oc
    .route({
      method: 'POST',
      path: '/v2/transfers/{transferId}/travel-rule',
      tags: ['Transfers'],
      summary: 'Submit deposit travel rule information',
      description:
        'Submit travel rule information for a deposit transfer held pending compliance review.\n\nRequired fields vary by jurisdiction and may include originator name, address, date of birth, personal ID, `accountNumber`, and `financialServiceProvider`.\n\nIf the submitted information satisfies all jurisdictional requirements, `status` will be `completed` and the transfer will proceed. Otherwise, `status` will be `incomplete` and `missingFields` will indicate which fields still need to be provided.',
      successDescription: 'Successfully submitted travel rule information.',
    })
    .input(
      type({
        transferId: type('string').and(/^transfer_[a-f0-9\-]{36}$/),
        'isSelf?': type('boolean').describe(
          'Indicates whether the user attests that the originating wallet belongs to them.',
        ),
        'isIntermediary?': IsIntermediarySchema,
        'attestVerifiedWalletOwnership?': type('boolean').describe(
          "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
        ),
        'originator?': DepositTravelRuleOriginatorSchema.describe(
          'Originator information for the travel rule submission.',
        ),
        'beneficiary?': DepositTravelRuleBeneficiarySchema.describe(
          'Beneficiary information for the travel rule submission.',
        ),
      }),
    )
    .output(DepositTravelRuleResponseSchema),
  getV2PaymentSessions: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions',
      tags: ['Payment Sessions'],
      summary: 'List payment sessions',
      description:
        'Returns a paginated list of payment sessions that the API key has permission to access.',
      successDescription: 'Successfully listed payment sessions.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          paymentSessions: type(PaymentSessionSchema)
            .array()
            .describe('The list of payment sessions.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2PaymentSessions: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions',
      tags: ['Payment Sessions'],
      summary: 'Create a payment session',
      description:
        'Creates a payment session that defines what is being paid — amount, asset, and target. Optionally configure execution behavior, expiry deadlines, redirect URLs, and metadata.\n\nIf expiry deadlines are omitted, sensible defaults are applied (1 day for authorization, 7 days for capture, 30 days for refund). Expiries must be in ascending order — see the `expiries` object for details and constraints.\n\nReturns the session in `created` status. Next step: call one of the authorization endpoints (wallet or Coinbase) to authorize the payment.',
      successDescription: 'Successfully created payment session.',
    })
    .input(CreatePaymentSessionRequestSchema)
    .output(PaymentSessionSchema),
  getV2PaymentSessionsPaymentSessionId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}',
      tags: ['Payment Sessions'],
      summary: 'Get a payment session',
      description:
        'Retrieves a single payment session by its ID, including its current status, balances, and associated metadata. The API key must have permission to access the requested session.',
      successDescription: 'Successfully retrieved payment session.',
    })
    .input(type({ paymentSessionId: PaymentSessionIdSchema }))
    .output(PaymentSessionSchema),
  postV2PaymentSessionsPaymentSessionIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/cancel',
      tags: ['Payment Sessions'],
      summary: 'Cancel a payment session',
      description:
        'Cancels a payment session before any funds have been authorized or captured. The session must be in `created` status. Cancel is blocked while any authorization action is pending.\n\nOnce canceled, no further actions can be performed on the session. This is the only way to terminate a pre-authorization session — expiry deadlines block actions but do not automatically transition the session to a terminal state.',
      successDescription: 'Successfully canceled payment session.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'cancellationReason?': type('string').describe(
          'The reason for cancelling the payment session.',
        ),
      }),
    )
    .output(PaymentSessionSchema),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet/options',
      tags: ['Payment Sessions'],
      summary: 'Get wallet authorization options',
      description:
        'Returns the available wallet authorization options for a payment session. The session must be in `created` status.\n\nProvide one or more payer wallet addresses as query parameters. Each option specifies the currency, amount, network, and payloads the payer must sign to authorize the payment. Present the options to the payer and let them choose one, then call **Authorize Wallet** with the selected option.\n\nThis is a stateless read operation — the session is not modified.\n\nIf a requested address has no eligible authorization options (e.g. insufficient funds), it appears in `ineligibleAddresses` with a `code` and `message` instead of being absent from `options`. When an address is ineligible because of `insufficient_funds`, its `fundsRequired` array lists, per enabled (network, asset) combination, the current balance and required balance the payer needs to become eligible.\n\nOnly the preferred funding route for each asset is quoted. When an address holds enough funds but that route cannot be quoted, for example because the quote rejected the amount, the address appears with `code: option_unavailable` and no `fundsRequired`. A same-network route on the settlement network does not need a cross-chain quote, so it stays available when the quote provider is unavailable.',
      successDescription: 'Successfully retrieved wallet authorization options.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        addresses: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(BlockchainAddressSchema).array())
              .and(type('1 <= unknown[] <= 5'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    )
    .output(WalletAuthorizationOptionsResponseSchema),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet',
      tags: ['Payment Sessions'],
      summary: 'Authorize a payment session with a wallet',
      description:
        "**Customer-initiated.** Authorizes a payment session using the payer's wallet. The payer signs the payloads themselves, so this call is unauthenticated. The session must be in `created` status.\n\nThe `optionId` must match one of the options returned by the **Get Wallet Authorization Options** endpoint. Include the signed payloads for the selected option.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      successDescription: 'Successfully created wallet authorization.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        optionId: type('string').describe(
          'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
        ),
        signedPayloads: type(OnchainSignedPayloadSchema)
          .array()
          .describe(
            'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
          ),
        'metadata?': MetadataSchema,
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
        ),
      }),
    )
    .output(AuthorizationSchema),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/x402',
      tags: ['Payment Sessions'],
      summary: 'Authorize a payment session with x402',
      description:
        "**Customer-initiated.** Authorizes a payment session using x402. The payer supplies the payment payload, so this call is unauthenticated. The session must be in `created` status.\n\nThe client sends no request body. You may supply the base64-encoded x402-compliant payment payload in the optional **`PAYMENT-SIGNATURE`** header.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\n**402 Payment Required** may be returned when payment must be supplied before authorization can proceed. The **402** response uses the standard CDP **`Error`** JSON body and may include a **`PAYMENT-REQUIRED`** header (see the **402** response) describing accepted networks, assets, and amounts.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      successDescription:
        'Successfully created x402 authorization. The **PAYMENT-RESPONSE** header is always included on **200** responses.',
    })
    .input(type({ paymentSessionId: PaymentSessionIdSchema }))
    .output(AuthorizationSchema),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/coinbase',
      tags: ['Payment Sessions'],
      summary: 'Authorize a payment session with a Coinbase account',
      description:
        "**Merchant-initiated.** The merchant charges the payer's Coinbase account using an OAuth grant the payer authorized earlier, so the payer does not need to be present at payment time. The session must be in `created` status.\n\n**Authentication:** Requires a Coinbase OAuth Bearer token with the `coinbase:stablecoins:payment-create` scope.\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`.\n\nIf `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      successDescription: 'Successfully created Coinbase authorization.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'metadata?': MetadataSchema,
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
        ),
      }),
    )
    .output(AuthorizationSchema),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/mandate',
      tags: ['Payment Sessions'],
      summary: 'Authorize a payment session with a mandate',
      description:
        "**Merchant-initiated.** The merchant draws against a mandate in `approval_succeeded` status using the mandate's existing approval, so no fresh signature is required and the customer does not need to be present. The session must be in `created` status and the mandate must be in `approval_succeeded` status. When more than one mandate condition applies, the first match wins: an in-flight approval or revocation returns `409` (`mandate_action_pending`); `revokedAt` set returns `422` (`mandate_revoked`); `canceledAt` set returns `422` (`mandate_canceled`); a past `expiresAt` returns `400` (`mandate_expired`); any other status returns `422` (`mandate_invalid_status`).\n\nIt requires API key authentication: unlike the payer-present wallet flow there is no per-call signature to prove consent, so the merchant authenticates as the party entitled to draw against the mandate.\n\nThe charge must fall within the mandate's `policy`. Exceeding `maxPerAuthorization` or `maxPerPeriod` returns `422` (`mandate_policy_violation`).\n\nOn authorization, a hold is placed on the payer's funds. The authorization is returned in `pending` status and transitions asynchronously to `succeeded` or `failed`. If `autoCapture` is enabled on the session, a capture is automatically created after a successful authorization.",
      successDescription: 'Successfully created mandate authorization.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        mandateId: MandateIdSchema.describe(
          'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
        ),
        'metadata?': MetadataSchema,
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
        ),
      }),
    )
    .output(AuthorizationSchema),
  getV2PaymentSessionsPaymentSessionIdAuthorizations: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations',
      tags: ['Payment Sessions'],
      summary: 'List payment session authorizations',
      description:
        'Returns a paginated list of authorizations for a payment session. Each authorization represents a hold on funds and includes its current status and amount.',
      successDescription: 'Successfully listed authorizations.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          authorizations: type(AuthorizationSchema).array().describe('The list of authorizations.'),
        }),
      ).and(ListResponseSchema),
    ),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/authorizations/{authorizationId}',
      tags: ['Payment Sessions'],
      summary: 'Get a payment session authorization',
      description:
        'Retrieves a single authorization by its ID, including its current status, amount, and any associated onchain transactions.',
      successDescription: 'Successfully retrieved authorization.',
    })
    .input(
      type({ paymentSessionId: PaymentSessionIdSchema, authorizationId: AuthorizationIdSchema }),
    )
    .output(AuthorizationSchema),
  getV2PaymentSessionsPaymentSessionIdCaptures: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/captures',
      tags: ['Payment Sessions'],
      summary: 'List payment session captures',
      description:
        'Returns a paginated list of captures for a payment session. Each capture includes its status, amount, associated onchain transactions, and timestamps. Only captures accessible by the current API key are returned.',
      successDescription: 'Successfully listed captures.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(type({ captures: type(CaptureSchema).array().describe('The list of captures.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2PaymentSessionsPaymentSessionIdCaptures: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/captures',
      tags: ['Payment Sessions'],
      summary: 'Capture a payment session',
      description:
        'Captures authorized funds. The session must have a positive `capturable` balance and the `captureExpiresAt` deadline must not have passed.\n\nThis is an asynchronous operation. The capture is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nMultiple partial captures are allowed. If `amount` is omitted, the full remaining capturable amount is captured.',
      successDescription: 'Successfully created capture.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'amount?': type('string').describe(
          "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
        ),
        finalCapture: type('boolean').describe(
          'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
        ),
        'metadata?': MetadataSchema,
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
        ),
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
      }),
    )
    .output(CaptureSchema),
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/captures/{captureId}',
      tags: ['Payment Sessions'],
      summary: 'Get a payment session capture',
      description:
        'Retrieves a single capture by its ID, including status, captured amount, associated onchain transactions, and timestamps. Only returns the capture if the API key has permission to access it.',
      successDescription: 'Successfully retrieved capture.',
    })
    .input(type({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }))
    .output(CaptureSchema),
  getV2PaymentSessionsPaymentSessionIdVoids: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/voids',
      tags: ['Payment Sessions'],
      summary: 'List payment session voids',
      description:
        'Returns a paginated list of voids for a payment session. Each void includes its status, amount, associated onchain transactions, and timestamps. Only voids accessible by the current API key are returned.',
      successDescription: 'Successfully listed voids.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(type({ voids: type(VoidSchema).array().describe('The list of voids.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2PaymentSessionsPaymentSessionIdVoids: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/voids',
      tags: ['Payment Sessions'],
      summary: 'Void a payment session',
      description:
        'Releases all remaining capturable funds back to the payer. The session must have a positive `capturable` balance.\n\nThis is an asynchronous operation. The void is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nAfter voiding, no further captures can be made. Unlike **Cancel**, which works before authorization, void works after authorization.',
      successDescription: 'Successfully created void.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'metadata?': MetadataSchema,
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
        ),
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
      }),
    )
    .output(VoidSchema),
  getV2PaymentSessionsPaymentSessionIdVoidsVoidId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/voids/{voidId}',
      tags: ['Payment Sessions'],
      summary: 'Get a payment session void',
      description:
        'Retrieves a single void by its ID, including status, voided amount, associated onchain transactions, and timestamps. Only returns the void if the API key has permission to access it.',
      successDescription: 'Successfully retrieved void.',
    })
    .input(type({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }))
    .output(VoidSchema),
  getV2PaymentSessionsPaymentSessionIdRefunds: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/refunds',
      tags: ['Payment Sessions'],
      summary: 'List payment session refunds',
      description:
        'Returns a paginated list of refunds for a payment session. Each refund includes its status, amount, reason, associated onchain transactions, and timestamps. Only refunds accessible by the current API key are returned.',
      successDescription: 'Successfully listed refunds.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(type({ refunds: type(RefundSchema).array().describe('The list of refunds.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2PaymentSessionsPaymentSessionIdRefunds: oc
    .route({
      method: 'POST',
      path: '/v2/payment-sessions/{paymentSessionId}/refunds',
      tags: ['Payment Sessions'],
      summary: 'Refund a payment session',
      description:
        'Returns captured funds to the payer. The session must have a positive `refundable` balance and the `refundExpiresAt` deadline must not have passed.\n\nThis is an asynchronous operation. The refund is returned in `pending` status and transitions to `succeeded` or `failed`.\n\nIf `amount` is omitted, the full remaining refundable amount is refunded. Multiple partial refunds are supported.',
      successDescription: 'Successfully created refund.',
    })
    .input(
      type({
        paymentSessionId: PaymentSessionIdSchema,
        source: RefundSourceSchema.describe(
          'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
        ),
        'amount?': type('string').describe(
          "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
        ),
        'reason?': type('string').describe('The reason for the refund.'),
        'metadata?': MetadataSchema,
        'externalReferenceId?': ExternalReferenceIdSchema.describe(
          "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
        ),
        'customerDisplay?': OperationCustomerDisplaySchema.describe(
          "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
        ),
      }),
    )
    .output(RefundSchema),
  getV2PaymentSessionsPaymentSessionIdRefundsRefundId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-sessions/{paymentSessionId}/refunds/{refundId}',
      tags: ['Payment Sessions'],
      summary: 'Get a payment session refund',
      description:
        'Retrieves a single refund by its ID, including status, refunded amount, reason, associated onchain transactions, and timestamps. Only returns the refund if the API key has permission to access it.',
      successDescription: 'Successfully retrieved refund.',
    })
    .input(type({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }))
    .output(RefundSchema),
  getV2Mandates: oc
    .route({
      method: 'GET',
      path: '/v2/mandates',
      tags: ['Mandates'],
      summary: 'List mandates',
      description:
        'Returns a paginated list of mandates that the API key has permission to access. Filter by `address` (the funding `source`), `network`, and `status`.',
      successDescription: 'Successfully listed mandates.',
    })
    .input(
      type({
        'address?': BlockchainAddressSchema,
        'network?': PaymentSourceNetworkSchema,
        'status?': MandateStatusSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(type({ mandates: type(MandateSchema).array().describe('The list of mandates.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2Mandates: oc
    .route({
      method: 'POST',
      path: '/v2/mandates',
      tags: ['Mandates'],
      summary: 'Create a mandate',
      description:
        "Creates a mandate denominated in `asset`. Optionally set `policy` to cap debits; if omitted, a Coinbase-configured monthly max applies. The response always includes the resolved `policy`.\n\nReturns the mandate in `created` status with no `source`; it is not yet usable. Next step: have the customer approve it with **Get wallet approval options** then **Approve a mandate with a wallet**, which attaches the `source` and moves the mandate to `approval_succeeded`.\n\nA mandate's terms can't be modified once created. To change them, cancel the mandate and create a new one.",
      successDescription: 'Successfully created mandate.',
    })
    .input(CreateMandateRequestSchema)
    .output(MandateSchema),
  getV2MandatesMandateId: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}',
      tags: ['Mandates'],
      summary: 'Get a mandate',
      description:
        'Retrieves a single mandate by its ID, including its current `status`, `policy`, and `source`.',
      successDescription: 'Successfully retrieved mandate.',
    })
    .input(type({ mandateId: MandateIdSchema }))
    .output(MandateSchema),
  postV2MandatesMandateIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/mandates/{mandateId}/cancel',
      tags: ['Mandates'],
      summary: 'Cancel a mandate',
      description:
        'Ends the mandate off-chain. `status` becomes `canceled`, `canceledAt` is set, and new authorizations are blocked immediately; authorizations already in progress are not affected. Cancel can be called from any status except a fully revoked one (`revokedAt` set); canceling an already canceled mandate is a no-op that returns the mandate unchanged.\n\nCanceling does not touch the on-chain spending allowance, which may still be live afterward. The customer removes it separately with **Revoke a mandate with a wallet**; that later revocation sets `revokedAt` while `canceledAt` remains set.',
      successDescription: 'Successfully canceled mandate.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        'reason?': type('string').describe(
          'An optional human-readable reason for canceling the mandate.',
        ),
      }),
    )
    .output(MandateSchema),
  getV2MandatesMandateIdRevocations: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/revocations',
      tags: ['Mandates'],
      summary: 'List mandate revocations',
      description:
        'Returns all wallet revocations for the mandate, newest first. Each records an attempt to remove the spending allowance on-chain. A `succeeded` entry means the allowance has been removed.',
      successDescription: 'Successfully listed mandate revocations.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          revocations: type(RevocationSchema)
            .array()
            .describe('The list of revocations for the mandate, most recent first.'),
        }),
      ).and(ListResponseSchema),
    ),
  getV2MandatesMandateIdRevocationsRevocationId: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/revocations/{revocationId}',
      tags: ['Mandates'],
      summary: 'Get a mandate revocation',
      description: 'Retrieves a single revocation by ID.',
      successDescription: 'Successfully retrieved mandate revocation.',
    })
    .input(type({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }))
    .output(RevocationSchema),
  postV2MandatesMandateIdRevocationsWallet: oc
    .route({
      method: 'POST',
      path: '/v2/mandates/{mandateId}/revocations/wallet',
      tags: ['Mandates'],
      summary: 'Revoke a mandate with a wallet',
      description:
        "**Customer-initiated.** Removes the mandate's spending allowance on-chain using the customer's signed payloads from **Get wallet revocation options**. The customer signs the payloads themselves, so this call is unauthenticated. The mandate must have an active allowance and no approval or revocation in flight.\n\nReturns a `pending` revocation and moves the mandate to `revocation_pending`. When the network transaction confirms, `revokedAt` is set and `status` becomes `revocation_succeeded`; if it does not complete, `status` becomes `revocation_failed` and a new revocation can be submitted. Follow progress with **Get a mandate revocation** or the `acceptance.mandate.revocation_*` webhooks.\n\nA canceled mandate can still be revoked: the revocation sets `revokedAt` while `canceledAt` remains set.",
      successDescription: 'Successfully created mandate wallet revocation.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        optionId: type('string').describe(
          'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
        ),
        signedPayloads: type(OnchainSignedPayloadSchema)
          .array()
          .describe(
            'The processed payloads from the customer, corresponding to the payloads in the selected option.',
          ),
        'reason?': type('string').describe(
          'An optional human-readable reason for revoking the spending allowance.',
        ),
        'metadata?': MetadataSchema,
      }),
    )
    .output(RevocationSchema),
  getV2MandatesMandateIdRevocationsWalletOptions: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/revocations/wallet/options',
      tags: ['Mandates'],
      summary: 'Get wallet revocation options',
      description:
        "Returns the payloads the customer must sign to remove the mandate's spending allowance on-chain. The mandate must have an active allowance (approval succeeded, not yet revoked) and no approval or revocation in flight. A canceled mandate can still be revoked while its allowance is live.\n\nPresent the payloads to the customer to sign, then call **Revoke a mandate with a wallet** with the signed payloads.\n\nThis is a stateless read operation and does not modify the mandate. The payloads embed fresh signing data on each call, so sign and submit the payloads from a single response rather than caching them.",
      successDescription: 'Successfully retrieved wallet revocation options.',
    })
    .input(type({ mandateId: MandateIdSchema }))
    .output(WalletMandateRevocationOptionsResponseSchema),
  getV2MandatesMandateIdApprovals: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/approvals',
      tags: ['Mandates'],
      summary: 'List mandate approvals',
      description:
        'Returns the approvals for a mandate, most recent first. Each approval is an attempt to attach a funding `source`; inspect them to see why a mandate is not yet `approval_succeeded`: a `pending` attempt is still in progress, a `failed` one carries an `error`.',
      successDescription: 'Successfully listed mandate approvals.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          approvals: type(ApprovalSchema)
            .array()
            .describe('The list of approvals for the mandate, most recent first.'),
        }),
      ).and(ListResponseSchema),
    ),
  getV2MandatesMandateIdApprovalsApprovalId: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/approvals/{approvalId}',
      tags: ['Mandates'],
      summary: 'Get a mandate approval',
      description:
        'Retrieves a single approval by its ID, including its current `status`, its `onchainTransactions` once submitted, and, when it failed, its `error`. Poll this after **Approve a mandate with a wallet** to follow a `pending` approval to `succeeded` or `failed`, or consume the mandate webhooks instead.',
      successDescription: 'Successfully retrieved mandate approval.',
    })
    .input(type({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }))
    .output(ApprovalSchema),
  postV2MandatesMandateIdApprovalsWallet: oc
    .route({
      method: 'POST',
      path: '/v2/mandates/{mandateId}/approvals/wallet',
      tags: ['Mandates'],
      summary: 'Approve a mandate with a wallet',
      description:
        "**Customer-initiated.** Approves a mandate on a wallet source using the customer's signed payloads from **Get wallet approval options**. The customer signs the payloads themselves, so this call is unauthenticated. The mandate must be in `created` or `approval_failed` status, not expired, and have no approval or revocation in flight.\n\nReturns a `pending` approval and moves the mandate to `approval_pending`. On success the mandate's `source` is set and `status` becomes `approval_succeeded`; it can then be used by **Authorize a payment session with a mandate**. On failure `status` becomes `approval_failed` and a new approval can be submitted. Follow progress with **Get a mandate approval** or the `acceptance.mandate.approval_*` webhooks.",
      successDescription: 'Successfully created mandate wallet approval.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        optionId: type('string').describe(
          'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
        ),
        signedPayloads: type(OnchainSignedPayloadSchema)
          .array()
          .describe(
            'The processed payloads from the customer, corresponding to the payloads in the selected option.',
          ),
        'metadata?': MetadataSchema,
      }),
    )
    .output(ApprovalSchema),
  getV2MandatesMandateIdApprovalsWalletOptions: oc
    .route({
      method: 'GET',
      path: '/v2/mandates/{mandateId}/approvals/wallet/options',
      tags: ['Mandates'],
      summary: 'Get wallet approval options',
      description:
        'Returns the available wallet approval options for a mandate. The mandate must be in `created` or `approval_failed` status, not expired, and have no approval or revocation in flight.\n\nProvide one or more customer wallet addresses as query parameters. Each option specifies the network, asset, and payloads the customer must sign to approve the mandate. Present the options to the customer and let them choose one, then call **Approve a mandate with a wallet** with the selected option and its signed payloads.\n\nThis is a stateless read operation and does not modify the mandate. The payloads embed fresh on-chain signing data such as a `nonce` and `deadline`, so sign and submit the payloads from a single response rather than caching them.\n\nIf a requested address has no eligible approval options, it appears in `ineligibleAddresses` with a `code` and `message` instead of being absent from `options`.',
      successDescription: 'Successfully retrieved mandate wallet approval options.',
    })
    .input(
      type({
        mandateId: MandateIdSchema,
        addresses: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(BlockchainAddressSchema).array())
              .and(type('1 <= unknown[] <= 5'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'network?': PaymentSourceNetworkSchema,
        'asset?': AssetSchema,
      }),
    )
    .output(WalletMandateApprovalOptionsResponseSchema),
  postV2AcceptanceTopUpLinks: oc
    .route({
      method: 'POST',
      path: '/v2/acceptance/top-up-links',
      tags: ['Top-Up Links'],
      summary: 'Create a Top-Up Link',
      description:
        "Creates a Top-Up Link: a shareable hosted URL that lets a payer add funds to their balance. The resource is immutable once created. The link expires 24 hours after creation and funds a single purchase: once a purchase succeeds, the link is spent and cannot be used again. A purchase that fails does not consume the link, so the payer can retry until it expires. A link is not bound to a specific payer.\n\nProvide `topUpAmount` and `asset`; `orderTotalAmount`, `redirectUrl`, and `customerDisplay` are optional. When `redirectUrl` is supplied, its origin must exactly match one of the entity's configured allowed origins, and the URL must not contain a percent-decoded query key exactly equal to `toppedUpAmount`. The response includes the hosted `topUpUrl` to share with the payer. Creating a link is signaled to webhook subscribers by the `acceptance.top_up_link.created` event, and the purchase that spends the link emits an `acceptance.top_up_link.funds_added` event.\n\nSupply `customerDisplay.merchantName` to override the merchant name on this link's hosted page. The supplied value must not exceed 128 Unicode code points, including surrounding whitespace. Surrounding whitespace is removed before storage. An omitted or empty name after trimming uses the entity's profile name. The create response and creation webhook always return the resolved name stored on the link.",
      successStatus: 201,
      successDescription: 'Successfully created Top-Up Link.',
    })
    .input(CreateTopUpLinkRequestSchema)
    .output(TopUpLinkSchema),
  getV2Disbursements: oc
    .route({
      method: 'GET',
      path: '/v2/disbursements',
      tags: ['Disbursements'],
      summary: 'List disbursements',
      description:
        'Returns a paginated list of disbursements accessible to your API key. Filter by `status`, `sourceAccountId`, or `externalReferenceId`.',
      successDescription: 'Successfully listed disbursements.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'status?': PaymentActionStatusSchema,
        'sourceAccountId?': type('string'),
        'externalReferenceId?': type('string'),
      }),
    )
    .output(
      type(
        type({
          disbursements: type(DisbursementSchema).array().describe('The list of disbursements.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2Disbursements: oc
    .route({
      method: 'POST',
      path: '/v2/disbursements',
      tags: ['Disbursements'],
      summary: 'Create a disbursement',
      description:
        'Creates a disbursement from a CDP account you own to a Coinbase user account or an onchain address. Returns the disbursement with `pending` status while processing continues asynchronously.',
      successDescription: 'Successfully created disbursement.',
    })
    .input(CreateDisbursementRequestSchema)
    .output(DisbursementSchema),
  getV2DisbursementsDisbursementId: oc
    .route({
      method: 'GET',
      path: '/v2/disbursements/{disbursementId}',
      tags: ['Disbursements'],
      summary: 'Get a disbursement',
      description:
        'Returns the disbursement identified by `disbursementId`. Your API key must have permission to access the disbursement.',
      successDescription: 'Successfully retrieved disbursement.',
    })
    .input(type({ disbursementId: DisbursementIdSchema }))
    .output(DisbursementSchema),
  getV2EndUsers: oc
    .route({
      method: 'GET',
      path: '/v2/end-users',
      tags: ['End User Account Management'],
      summary: 'List end users',
      description:
        "Lists the end users belonging to the developer's CDP Project.\nBy default, the response is sorted by creation date in ascending order and paginated to 20 users per page.",
      successDescription: 'Successfully retrieved end users.',
    })
    .input(
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'createdAt=asc' | 'createdAt=desc'").array(),
          ),
        ),
      }),
    )
    .output(
      type(type({ endUsers: type(EndUserSchema).array().describe('The list of end users.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2EndUsers: oc
    .route({
      method: 'POST',
      path: '/v2/end-users',
      tags: ['End User Account Management'],
      summary: 'Create end user',
      description:
        "Creates an end user. An end user is an entity that can own CDP EVM accounts, EVM smart accounts, and/or Solana accounts. 1 or more authentication methods must be associated with an end user. By default, no accounts are created unless the optional `evmAccount` and/or `solanaAccount` fields are provided.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successStatus: 201,
      successDescription: 'Successfully created end user.',
    })
    .input(
      type({
        'userId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
          ),
        authenticationMethods: AuthenticationMethodsSchema,
        'evmAccount?': type({
          'createSmartAccount?': type('boolean').describe(
            'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
          ),
          'enableSpendPermissions?': type('boolean').describe(
            'If true, enables spend permissions for the EVM smart account.',
          ),
        }).describe('Configuration for creating an EVM account for the end user.'),
        'solanaAccount?': type({
          'createSmartAccount?': type('boolean').describe(
            'Only false is a valid option since currently smart accounts on Solana are not supported.',
          ),
        }).describe('Configuration for creating a Solana account for the end user.'),
      }),
    )
    .output(EndUserSchema),
  postV2EndUsersAuthValidateToken: oc
    .route({
      method: 'POST',
      path: '/v2/end-users/auth/validate-token',
      tags: ['End User Account Management'],
      summary: 'Validate end user access token',
      description:
        "Validates the end user's access token and returns the end user's information. Returns an error if the access token is invalid or expired.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successDescription:
        "Confirms that the access token is valid and returns the end user's information.",
    })
    .input(
      type({
        accessToken: type('string').describe('The access token in JWT format to verify.'),
      }).describe("The request body for a developer to verify an end user's access token."),
    )
    .output(EndUserSchema),
  getV2EndUsersUserId: oc
    .route({
      method: 'GET',
      path: '/v2/end-users/{userId}',
      tags: ['End User Account Management'],
      summary: 'Get end user',
      description:
        "Gets an end user by ID.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successDescription: 'Successfully got end user.',
    })
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) }))
    .output(EndUserSchema),
  getV2EndUsersLookup: oc
    .route({
      method: 'GET',
      path: '/v2/end-users/lookup',
      tags: ['End User Account Management'],
      summary: 'Look up end users by identity',
      description:
        "Looks up end users. Exactly one lookup type must be provided per request:\n\n- **email**: searches across all email-based authentication methods\n  (email, Google, Apple, GitHub). May return multiple end users if the\n  same email address appears across different auth methods.\n\n- **oauthProvider + oauthSubject**: looks up a user by their OAuth\n  provider and subject (the `sub` claim from the provider's ID token).\n  Both params must be provided together.\n\n- **phoneNumber**: looks up a user by their SMS-verified phone number.\n- **siweAddress**: looks up a user by the Ethereum address they authenticated\n  with via Sign In With Ethereum (EIP-4361).\n\n\nReturns all matching end users. If no end users match, an empty array is returned.\n\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successDescription: 'Successfully looked up end users.',
    })
    .input(
      type({
        'email?': EmailSchema,
        'oauthProvider?': OAuth2ProviderTypeSchema,
        'oauthSubject?': type('string'),
        'phoneNumber?': PhoneNumberSchema,
        'siweAddress?': BlockchainAddressSchema,
      }),
    )
    .output(
      type({
        endUsers: type(EndUserSchema)
          .array()
          .describe('The list of end users matching the lookup.'),
      }),
    ),
  postV2EndUsersUserIdEvm: oc
    .route({
      method: 'POST',
      path: '/v2/end-users/{userId}/evm',
      tags: ['End User Account Management'],
      summary: 'Add EVM account to end user',
      description:
        "Adds a new EVM EOA account to an existing end user. End users can have up to 10 EVM accounts.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successStatus: 201,
      successDescription: 'Successfully added EVM account to end user.',
    })
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) }))
    .output(type({ evmAccount: EndUserEvmAccountSchema })),
  postV2EndUsersUserIdEvmSmartAccount: oc
    .route({
      method: 'POST',
      path: '/v2/end-users/{userId}/evm-smart-account',
      tags: ['End User Account Management'],
      summary: 'Add EVM smart account to end user',
      description:
        "Creates an EVM smart account for an existing end user. The backend will create a new EVM EOA account to serve as the owner of the smart account.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successStatus: 201,
      successDescription: 'Successfully added EVM smart account to end user.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'enableSpendPermissions?': type('boolean').describe(
          'If true, enables spend permissions for the EVM smart account.',
        ),
      }),
    )
    .output(type({ evmSmartAccount: EndUserEvmSmartAccountSchema })),
  postV2EndUsersUserIdSolana: oc
    .route({
      method: 'POST',
      path: '/v2/end-users/{userId}/solana',
      tags: ['End User Account Management'],
      summary: 'Add Solana account to end user',
      description:
        "Adds a new Solana account to an existing end user. End users can have up to 10 Solana accounts.\nThis API is intended to be used by the developer's own backend, and is authenticated using the developer's CDP API key.",
      successStatus: 201,
      successDescription: 'Successfully added Solana account to end user.',
    })
    .input(type({ userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/) }))
    .output(type({ solanaAccount: EndUserSolanaAccountSchema })),
  postV2EndUsersImport: oc
    .route({
      method: 'POST',
      path: '/v2/end-users/import',
      tags: ['End User Account Management'],
      summary: 'Import end user private key',
      description:
        "Imports an existing private key for an end user into the developer's CDP Project. The private key must be encrypted using the CDP SDK's encryption scheme before being sent to this endpoint. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.\n\nThis endpoint allows developers to import existing keys for their end users, supporting both EVM and Solana key types. The end user must have at least one authentication method configured.",
      successStatus: 201,
      successDescription:
        'Successfully imported key and created end user with the associated account.',
    })
    .input(
      type({
        userId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
          ),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: type('string').describe(
          "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
        ),
        keyType: type("'evm' | 'solana'").describe(
          'The type of key being imported. Determines what type of account will be associated for the end user.',
        ),
      }),
    )
    .output(EndUserSchema),
  getV2EmbeddedWalletApiEvmBorrowProducts: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/evm/borrow-products',
      tags: ['End User Accounts'],
      summary: 'List borrow products',
      description:
        'Lists the borrow products available across all supported networks and protocols. If a network and/or protocol query parameter is supplied, then borrow products are filtered and returned accordingly.\nA borrow product is a protocol-native representation of a borrowable market, describing the venue that hosts it, the assets that can be borrowed or posted as collateral, and their collateral and debt capabilities. For example, a Morpho Blue market that lends USDC against cbBTC.',
      successDescription: 'Successfully listed borrow products.',
    })
    .input(
      type({
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'network?': BorrowProductNetworkSchema,
        'protocol?': BorrowProductProtocolSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          borrowProducts: type(BorrowProductSchema)
            .array()
            .describe(
              'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
            ),
        }).describe('Response containing a list of borrow products.'),
      ).and(ListResponseSchema),
    ),
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/evm/borrow-products/{borrowProductId}',
      tags: ['End User Accounts'],
      summary: 'Get a borrow product',
      description:
        "Gets a single borrow product by its ID.\nThe ID is a stable identifier that uniquely identifies a single borrow product based on the product's onchain parameters. A borrow product is a protocol-native representation of a borrowable market, describing the venue that hosts it and the assets that participate in it together with their collateral and debt capabilities.",
      successDescription: 'Successfully retrieved the borrow product.',
    })
    .input(
      type({
        borrowProductId: BorrowProductIdSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(BorrowProductSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/transaction',
      tags: ['End User Accounts'],
      summary: 'Sign transaction via end user EVM account',
      description:
        'Signs a transaction with the given end user EVM account.\nThe transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md). The developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe(
          'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/send/transaction',
      tags: ['End User Accounts'],
      summary: 'Send transaction via end user EVM account',
      description:
        'Signs a transaction with the given end user EVM account and sends it to the indicated supported network. This API handles nonce management and gas estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction. The transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md).\n\n\n**Transaction fields and API behavior**\n\n- `to` *(Required)*: The address of the contract or account to send the transaction to.\n- `chainId` *(Ignored)*: The value of the `chainId` field in the transaction is ignored.\n  The transaction will be sent to the network indicated by the `network` field in the request body.\n\n- `nonce` *(Optional)*: The nonce to use for the transaction. If not provided, the API will assign\n   a nonce to the transaction based on the current state of the account.\n\n- `maxPriorityFeePerGas` *(Optional)*: The maximum priority fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `maxFeePerGas` *(Optional)*: The maximum fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `gasLimit` *(Optional)*: The gas limit to use for the transaction. If not provided, the API will estimate a value\n  based on the `to` and `data` fields of the transaction.\n\n- `value` *(Optional)*: The amount of ETH, in wei, to send with the transaction.\n- `data` *(Optional)*: The data to send with the transaction; only used for contract calls.\n- `accessList` *(Optional)*: The access list to use for the transaction.',
      successDescription: 'Successfully signed and sent transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        network: type(
          "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
        ).describe('The network to send the transaction to.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/send/{asset}',
      tags: ['End User Accounts'],
      summary: 'Send USDC on EVM',
      description:
        'Sends USDC from an end user\'s EVM account (EOA or Smart Account) to a recipient address on a supported EVM network. This endpoint simplifies USDC transfers by automatically handling contract resolution, decimal conversion, gas estimation, and transaction encoding.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50").',
      successDescription: 'Successfully sent transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        to: BlockchainAddressSchema.describe('The 0x-prefixed address of the recipient.'),
        amount: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
        network: type(
          "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
        ).describe('The EVM network to send USDC on.'),
        'useCdpPaymaster?': type('boolean').describe(
          'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
        ),
        'paymasterContext?': PaymasterContextSchema,
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        'transactionHash?': type('string | null').describe(
          'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
        ),
        'userOpHash?': type('string | null').describe(
          'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
        ),
      }),
    ),
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/positions',
      tags: ['End User Accounts'],
      summary: 'List lend positions',
      description:
        "Lists non-zero lend positions held by an end user's EVM address, which can be an externally owned account or a smart account belonging to the end user. Only positions in vaults belonging to the authenticated project are returned.\nWhen `vaultIds` is omitted, discovery uses vaults previously tracked for the address through a successful deposit-calldata request. Deposits or share transfers performed outside that flow do not automatically register new vaults for discovery. Supply `vaultIds` to read specific project-owned vaults.\nPositions are ordered by vault ID. `pageSize` defaults to 20 and must be between 1 and 100. Keep the address and vault filter unchanged when following `nextPageToken`. Each page fetches fresh balances. Positions and balances may change between page requests as deposits, withdrawals, or yield accrual occur.",
      successDescription: 'Successfully listed lend positions.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'vaultIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(VaultIdSchema).array())
              .and(type('1 <= unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type(
        type({
          lendPositions: type(LendPositionSchema)
            .array()
            .describe('The lend positions on this page. Empty when no matching positions remain.'),
        }).describe("The account's non-zero lend positions in project-owned vaults."),
      ).and(ListResponseSchema),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/deposit',
      tags: ['End User Accounts'],
      summary: 'Deposit into a vault',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM account into a vault. The end user signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction.\nThe transaction hash is returned in the response.\nFor deposits from EVM Smart Accounts, use `depositToVaultWithEndUserEvmSmartAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      successDescription: 'Successfully broadcast the deposit.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(EoaVaultDepositResponseSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/withdraw',
      tags: ['End User Accounts'],
      summary: 'Withdraw from a vault',
      description:
        'Withdraws the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM account\'s position in a vault. The end user signs an EIP-2612 permit over their vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction.\nThe transaction hash is returned in the response.\nFor withdrawals from EVM Smart Accounts, use `withdrawFromVaultWithEndUserEvmSmartAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.',
      successDescription: 'Successfully broadcast the withdrawal.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(EoaVaultWithdrawResponseSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/message',
      tags: ['End User Accounts'],
      summary: 'Sign EIP-191 message via end user EVM account',
      description:
        'Signs an [EIP-191](https://eips.ethereum.org/EIPS/eip-191) message with the given end user EVM account.\n\nPer the specification, the message in the request body is prepended with `0x19 <0x45 (E)> <thereum Signed Message:\\n" + len(message)>` before being signed.',
      successDescription: 'Successfully signed message.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        message: type('string').describe('The message to sign.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/typed-data',
      tags: ['End User Accounts'],
      summary: 'Sign EIP-712 typed data via end user EVM account',
      description:
        'Signs [EIP-712](https://eips.ethereum.org/EIPS/eip-712) typed data with the given end user EVM account.',
      successDescription: 'Successfully signed typed data.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account belonging to the end user.'),
        typedData: EIP712MessageSchema,
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the typed data, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  getV2EmbeddedWalletApiEndUsersUserIdDelegation: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/end-users/{userId}/delegation',
      tags: ['End User Accounts'],
      summary: 'Get delegation for end user',
      description:
        'Returns the active delegation for the specified end user, if one exists. This operation can be performed by the end user themselves or by a developer using their API key.',
      successDescription: 'Active delegation found.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    ),
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegation: oc
    .route({
      method: 'DELETE',
      path: '/v2/embedded-wallet-api/end-users/{userId}/delegation',
      tags: ['End User Accounts'],
      summary: 'Revoke delegation for end user (deprecated)',
      description:
        '> **Deprecation Notice:** Prefer\n> [Revoke delegation for end user](#operation/revokeDelegationForEndUser)\n> (`POST /v2/embedded-wallet-api/end-users/{userId}/delegation/revoke`), which takes the\n> same request body. This `DELETE` path will be removed on **2026-10-22**.\n\nRevokes all active delegations for the specified end user. This operation\ncan be performed by the end user themselves or by a developer using their\nAPI key.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Delegation revoked successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/delegation/revoke',
      tags: ['End User Accounts'],
      summary: 'Revoke delegation for end user',
      description:
        'Revokes all active delegations for the specified end user. This operation can be performed by the end user themselves or by a developer using their API key.',
      successStatus: 204,
      successDescription: 'Delegation revoked successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
      tags: ['End User Accounts'],
      summary: 'Get account-scoped delegation for end user',
      description:
        "Returns the active account-scoped delegation for the specified end user account, if one exists. Useful for showing delegation status in a UI.\nWhen the address corresponds to an EVM Smart Account, this returns the delegation for the Smart Account's owner EOA.",
      successDescription: 'Active delegation found.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
      tags: ['End User Accounts'],
      summary: 'Create account-scoped delegation for end user',
      description:
        "Creates an account-scoped delegation that allows a developer to sign on behalf of an end user for a single blockchain account (identified by its address) for the specified duration. The end user must be authenticated to authorize this delegation.\nMultiple account-scoped delegations may exist concurrently for a single end user (one per canonical account address). Account-scoped and user-scoped delegations cannot coexist for the same user.\nWhen the address corresponds to an EVM Smart Account, the delegation is scoped to the Smart Account's owner EOA rather than the Smart Account address itself. This means `/address/{smartAccountAddress}/delegation` and `/address/{ownerEoaAddress}/delegation` resolve to the same delegation, and the 409 `account_scoped_delegation_active` error may be returned when creating via either address if one already exists for the canonical owner.",
      successStatus: 201,
      successDescription: 'Delegation created successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date until which the delegation is valid.'),
      }),
    ),
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: oc
    .route({
      method: 'DELETE',
      path: '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
      tags: ['End User Accounts'],
      summary: 'Revoke account-scoped delegation for end user (deprecated)',
      description:
        "> **Deprecation Notice:** Prefer\n> [Revoke account-scoped delegation for end user](#operation/revokeDelegationForEndUserAccount)\n> (`POST /v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke`),\n> which takes the same request body. This `DELETE` path will be removed on **2026-10-22**.\n\nRevokes the active account-scoped delegation for the specified end user account.\nOther account-scoped delegations for the same user are unaffected. This operation\ncan be performed by the end user themselves or by a developer using their API key.\n\nWhen the address corresponds to an EVM Smart Account, this revokes the delegation for the\nSmart Account's owner EOA.",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Delegation revoked successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke',
      tags: ['End User Accounts'],
      summary: 'Revoke account-scoped delegation for end user',
      description:
        "Revokes the active account-scoped delegation for the specified end user account. Other account-scoped delegations for the same user are unaffected. This operation can be performed by the end user themselves or by a developer using their API key.\nWhen the address corresponds to an EVM Smart Account, this revokes the delegation for the Smart Account's owner EOA.",
      successStatus: 204,
      successDescription: 'Delegation revoked successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/eip7702/delegation',
      tags: ['End User Accounts'],
      summary: 'Create EIP-7702 delegation for end user EVM account',
      description:
        "Creates an EIP-7702 delegation for an end user's EVM EOA account, upgrading it with smart account capabilities.\n\nThis endpoint:\n- Retrieves delegation artifacts from onchain\n- Signs the EIP-7702 authorization for delegation\n- Assembles and submits a Type 4 transaction\n- Creates an associated smart account object\n\nThe delegation allows the EVM EOA to be used as a smart account, which enables batched transactions and gas sponsorship via paymaster.",
      successStatus: 201,
      successDescription: 'Delegation operation created successfully.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The 0x-prefixed address of the EVM account to delegate.'),
        network: EvmEip7702DelegationNetworkSchema,
        'enableSpendPermissions?': type('boolean').describe(
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        delegationOperationId: type('string.uuid').describe(
          'The unique identifier for the delegation operation. Use this to poll the operation status.',
        ),
      }),
    ),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/user-operations/{userOpHash}',
      tags: ['End User Accounts'],
      summary: 'Get a user operation for end user EVM Smart Account',
      description: "Gets a user operation by its hash for an end user's EVM Smart Account.",
      successDescription: 'Successfully retrieved the user operation.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/send',
      tags: ['End User Accounts'],
      summary: 'Send user operation for end user Smart Account',
      description: "Prepares, signs, and sends a user operation for an end user's Smart Account.",
      successDescription: 'The user operation was successfully prepared, signed, and sent.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        useCdpPaymaster: type('boolean').describe(
          'Whether to use the CDP Paymaster for the user operation.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
        ),
        'paymasterContext?': PaymasterContextSchema,
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
        'dataSuffix?': type('string')
          .and(/^0x[0-9a-fA-F]+$/)
          .describe(
            'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
          ),
      }),
    )
    .output(EvmUserOperationSchema),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: oc
    .route({
      method: 'GET',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
      tags: ['End User Accounts'],
      summary: 'List borrow positions for an end user smart account',
      description:
        'Lists the borrow positions held by an end user smart account, with the live onchain state of each position read at a point-in-time snapshot.\nA borrow position represents collateral posted and a loan borrowed against it in a borrow product, such as a Morpho Blue market that lends USDC against cbBTC. Each position reports its current collateral and debt balances, its health factor, and its health status. Returns an empty list if the smart account has no borrow positions.',
      successDescription: 'Successfully listed borrow positions.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(
      type(
        type({
          borrowPositions: type(BorrowPositionSchema)
            .array()
            .describe('The borrow positions held by the smart account.'),
        }).describe('Response containing a list of borrow positions.'),
      ).and(ListResponseSchema),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
      tags: ['End User Accounts'],
      summary: 'Create a borrow position for an end user smart account',
      description:
        "Creates a borrow position for a specific borrow product, by posting collateral from an end user smart account and borrowing a loan against it. One position can be opened per borrow product for a given smart account.\nA borrow product is a protocol-native representation of a borrowable market, such as a Morpho Blue market that lends USDC against cbBTC. The `borrowProductId` identifies the product to borrow against, and the `collateralAmount` and `loanAmount` specify the collateral to post and the loan to take, both expressed as decimal strings in standard unit denomination of their respective tokens.\nA user operation is broadcast to open the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, use the borrow positions list endpoint to view the user's active positions.",
      successDescription:
        'Successfully created the borrow position and broadcast the user operation.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        borrowProductId: BorrowProductIdSchema,
        collateralAmount: PositiveDecimalSchema.describe(
          'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
        ),
        loanAmount: PositiveDecimalSchema.describe(
          'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
        ),
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
        useCdpPaymaster: type('boolean').describe(
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
        ),
        'paymasterContext?': PaymasterContextSchema.describe(
          'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/adjust',
      tags: ['End User Accounts'],
      summary: 'Adjust a borrow position for an end user smart account',
      description:
        "Adjusts an existing borrow position for a specific borrow product by supplying collateral, withdrawing collateral, repaying debt, and/or borrowing more of the loan asset from an end user smart account.\nThe `borrowProductId` identifies the product whose position to adjust, and the `addCollateralAmount`, `removeCollateralAmount`, `repayLoanAmount`, and `borrowLoanAmount` fields specify the changes to apply, each expressed as a decimal string in standard unit denomination of the respective token.\nA single request must not combine `addCollateralAmount` with `removeCollateralAmount` or `repayLoanAmount`, and must not combine `borrowLoanAmount` with `repayLoanAmount` or `removeCollateralAmount`. Otherwise any subset of the four amount fields may be supplied; at least one is required.\nA user operation is broadcast to adjust the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, use the borrow positions list endpoint to view the user's adjusted positions.",
      successDescription:
        'Successfully broadcast the user operation to adjust the borrow position.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        borrowProductId: BorrowProductIdSchema,
        'addCollateralAmount?': PositiveDecimalSchema.describe(
          'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
        ),
        'removeCollateralAmount?': PositiveDecimalSchema.describe(
          'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
        ),
        'repayLoanAmount?': PositiveDecimalSchema.describe(
          'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
        ),
        'borrowLoanAmount?': PositiveDecimalSchema.describe(
          'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
        ),
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
        useCdpPaymaster: type('boolean').describe(
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
        ),
        'paymasterContext?': PaymasterContextSchema.describe(
          'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/close',
      tags: ['End User Accounts'],
      summary: 'Close a borrow position for an end user smart account',
      description:
        "Closes an end user smart account's borrow position by fully repaying its outstanding loan and withdrawing all remaining collateral back to the smart account, in a single user operation.\nA borrow position is identified by the smart account `address` and the `borrowProductId` in the request body, since a smart account holds at most one position per borrow product. Closing repays the entire accrued debt and withdraws the full collateral balance; there is no partial close. To adjust a position without closing it, use `adjustBorrowPositionWithEndUserAccount` instead.\nA user operation is broadcast to close the position onchain. Poll `getUserOperationWithEndUserAccount` with the returned `userOpHash` until it reaches a terminal state. Once the user operation succeeds onchain, the position is closed and no longer appears in the borrow positions list.",
      successDescription: 'Successfully broadcast the user operation to close the borrow position.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        borrowProductId: BorrowProductIdSchema,
        walletSecretId: type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
        useCdpPaymaster: type('boolean').describe(
          'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
        ),
        'paymasterUrl?': UrlSchema.describe(
          'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
        ),
        'paymasterContext?': PaymasterContextSchema.describe(
          'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/deposit',
      tags: ['End User Accounts'],
      summary: 'Deposit into a vault from a Smart Account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an end user\'s EVM Smart Account into a vault. The token approval and deposit are batched into a single user operation, whose hash is returned in `userOpHash`.\nBecause the approval and deposit execute atomically in a single user operation, no share-price guard is required.\nPoll `getUserOperationWithEndUserAccount` until the user operation reaches a terminal status.\nFor deposits from EOA accounts, use `depositToVaultWithEndUserAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      successDescription:
        'Successfully broadcast the deposit user operation. Poll `getUserOperationWithEndUserAccount` for its status.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/withdraw',
      tags: ['End User Accounts'],
      summary: 'Withdraw from a vault from a Smart Account',
      description:
        "Withdraws the vault's underlying asset (e.g. USDC) from an end user's EVM Smart Account's position in a vault. The share approval and withdrawal are batched into a single user operation, whose hash is returned in `userOpHash`.\nThe withdrawal reverts if the vault's share price moves beyond `maxSlippageBps` before the user operation is included onchain.\nPoll `getUserOperationWithEndUserAccount` until the user operation reaches a terminal status.\nFor withdrawals from EOA accounts, use `withdrawFromVaultWithEndUserAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., \"1.5\", \"25.50\") in the standard unit denomination of the vault's underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.",
      successDescription:
        'Successfully broadcast the withdrawal user operation. Poll `getUserOperationWithEndUserAccount` for its status.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/message',
      tags: ['End User Accounts'],
      summary: 'Sign Base64-encoded message',
      description:
        "Signs an arbitrary Base64 encoded message with the given Solana account.\n**WARNING:**  Never sign a message that you didn't generate as it may put your funds at risk.",
      successDescription: 'Successfully signed message.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The base58 encoded address of the Solana account belonging to the end user.'),
        message: type('string').describe('The base64 encoded arbitrary message to sign.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a base58 encoded string.',
        ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/transaction',
      tags: ['End User Accounts'],
      summary: 'Sign transaction via end user Solana account',
      description:
        'Signs a transaction with the given end user Solana account.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n**Transaction types**\nThe following transaction types are supported:\n* [Legacy transactions](https://solana-labs.github.io/solana-web3.js/classes/Transaction.html)\n* [Versioned transactions](https://solana-labs.github.io/solana-web3.js/classes/VersionedTransaction.html)\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The base58 encoded address of the Solana account belonging to the end user.'),
        'network?': type("'solana' | 'solana-devnet'").describe(
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        ),
        transaction: type('string').describe('The base64 encoded transaction to sign.'),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/x402-payment',
      tags: ['End User Accounts'],
      summary: 'Sign x402 payment via end user Solana account',
      description:
        "Signs an x402 payment payload using the end user's given Solana account.\nAccepts the full x402 payment required response body from a resource server plus an index into the accepts array selecting which payment option to sign. The paymentRequired envelope's x402Version, resource, and extensions are carried through into the signed payment payload; only the selected accept entry becomes paymentPayload.accepted.\nReturns a signed payment payload that can be base64-encoded and sent in the PAYMENT-SIGNATURE header of the resource request.\nIf acceptsIndex is out of range for paymentRequired.accepts, or the selected accept is not a Solana network payment option, the request fails with 422.",
      successDescription: 'Successfully signed x402 payment payload.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        paymentRequired: X402PaymentRequiredSchema.describe(
          'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
        ),
        acceptsIndex: type('number.integer >= 0').describe(
          'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
        ),
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe("The base58 encoded address of the end user's Solana account to sign with."),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
      }),
    )
    .output(
      type({
        paymentPayload: X402PaymentPayloadSchema.describe(
          'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
        ),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/solana/send/transaction',
      tags: ['End User Accounts'],
      summary: 'Send transaction via end user Solana account',
      description:
        'Signs a transaction with the given end user Solana account and sends it to the indicated supported network.\nThe API handles recent blockhash management and fee estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n**Transaction types**\nThe following transaction types are supported:\n* [Legacy transactions](https://solana.com/developers/guides/advanced/versions#current-transaction-versions)\n* [Versioned transactions](https://solana.com/developers/guides/advanced/versions)\n**Instruction Batching**\nTo batch multiple operations, include multiple instructions within a single transaction. All instructions within a transaction are executed atomically - if any instruction fails, the entire transaction fails and is rolled back.\n**Network Support**\nThe following Solana networks are supported:\n* `solana` - Solana Mainnet\n* `solana-devnet` - Solana Devnet\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed and sent transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The base58 encoded address of the Solana account belonging to the end user.'),
        network: type("'solana' | 'solana-devnet'").describe(
          'The Solana network to send the transaction to.',
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
        transaction: type('string').describe(
          'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
        ),
        'useCdpSponsor?': type('boolean').describe(
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
        ),
      }),
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    ),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset: oc
    .route({
      method: 'POST',
      path: '/v2/embedded-wallet-api/end-users/{userId}/solana/{address}/send/{asset}',
      tags: ['End User Accounts'],
      summary: 'Send USDC on Solana',
      description:
        'Sends USDC from an end user\'s Solana account to a recipient address on the Solana network. This endpoint simplifies USDC transfers by automatically handling mint resolution, Associated Token Account (ATA) creation, decimal conversion, and transaction encoding.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50").\nUse the optional `createRecipientAta` parameter to control whether the sender pays for creating the recipient\'s Associated Token Account if it doesn\'t exist.',
      successDescription: 'Successfully sent transaction.',
    })
    .input(
      type({
        userId: type('string').and(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        'projectID?': type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
        to: BlockchainAddressSchema.describe('The base58 encoded address of the recipient.'),
        amount: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
        network: type("'solana' | 'solana-devnet'").describe('The Solana network to send USDC on.'),
        'createRecipientAta?': type('boolean').describe(
          "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
        ),
        'walletSecretId?': type('string')
          .and(/^[a-zA-Z0-9-]{1,100}$/)
          .describe(
            'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
        'useCdpSponsor?': type('boolean').describe(
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
        ),
      }),
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    ),
  getV2EvmAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/evm/accounts',
      tags: ['EVM Accounts'],
      summary: 'List EVM accounts',
      description:
        "Lists the EVM accounts belonging to the developer's CDP Project.\nThe response is paginated, and by default, returns 20 accounts per page.",
      successDescription: 'Successfully listed EVM accounts.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({ accounts: type(EvmAccountSchema).array().describe('The list of EVM accounts.') }),
      ).and(ListResponseSchema),
    ),
  postV2EvmAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts',
      tags: ['EVM Accounts'],
      summary: 'Create EVM account',
      description: 'Creates a new EVM account.',
      successStatus: 201,
      successDescription: 'Successfully created EVM account.',
    })
    .input(
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe('The ID of the account-level policy to apply to the account.'),
      }),
    )
    .output(EvmAccountSchema),
  getV2EvmAccountsAddress: oc
    .route({
      method: 'GET',
      path: '/v2/evm/accounts/{address}',
      tags: ['EVM Accounts'],
      summary: 'Get EVM account by address',
      description: 'Gets an EVM account by its address.',
      successDescription: 'Successfully got EVM account.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmAccountSchema),
  putV2EvmAccountsAddress: oc
    .route({
      method: 'PUT',
      path: '/v2/evm/accounts/{address}',
      tags: ['EVM Accounts'],
      summary: 'Update EVM account',
      description:
        "Updates an existing EVM account. Use this to update the account's name or account-level policy.",
      successDescription: 'Successfully updated EVM account.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .describe(
            'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
          ),
      }),
    )
    .output(EvmAccountSchema),
  getV2EvmAccountsByNameName: oc
    .route({
      method: 'GET',
      path: '/v2/evm/accounts/by-name/{name}',
      tags: ['EVM Accounts'],
      summary: 'Get EVM account by name',
      description: 'Gets an EVM account by its name.',
      successDescription: 'Successfully got EVM account.',
    })
    .input(type({ name: type('string') }))
    .output(EvmAccountSchema),
  postV2EvmAccountsAddressSendTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/send/transaction',
      tags: ['EVM Accounts'],
      summary: 'Send transaction',
      description:
        'Signs a transaction with the given EVM account and sends it to the indicated supported network. This API handles nonce management and gas estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction. The transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md).\n\n\n**Transaction fields and API behavior**\n\n- `to` *(Required)*: The address of the contract or account to send the transaction to.\n- `chainId` *(Ignored)*: The value of the `chainId` field in the transaction is ignored.\n  The transaction will be sent to the network indicated by the `network` field in the request body.\n\n- `nonce` *(Optional)*: The nonce to use for the transaction. If not provided, the API will assign\n   a nonce to the transaction based on the current state of the account.\n\n- `maxPriorityFeePerGas` *(Optional)*: The maximum priority fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `maxFeePerGas` *(Optional)*: The maximum fee per gas to use for the transaction.\n   If not provided, the API will estimate a value based on current network conditions.\n\n- `gasLimit` *(Optional)*: The gas limit to use for the transaction. If not provided, the API will estimate a value\n  based on the `to` and `data` fields of the transaction.\n\n- `value` *(Optional)*: The amount of ETH, in wei, to send with the transaction.\n- `data` *(Optional)*: The data to send with the transaction; only used for contract calls.\n- `accessList` *(Optional)*: The access list to use for the transaction.',
      successDescription: 'Successfully signed and sent transaction.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: type(
          "'base' | 'base-sepolia' | 'ethereum' | 'ethereum-sepolia' | 'avalanche' | 'polygon' | 'optimism' | 'arbitrum' | 'arbitrum-sepolia' | 'world' | 'world-sepolia'",
        ).describe('The network to send the transaction to.'),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EvmAccountsAddressSignTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/sign/transaction',
      tags: ['EVM Accounts'],
      summary: 'Sign transaction',
      description:
        'Signs a transaction with the given EVM account.\nThe transaction should be serialized as a hex string using [RLP](https://ethereum.org/en/developers/docs/data-structures-and-encoding/rlp/).\n\nThe transaction must be an [EIP-1559 dynamic fee transaction](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md). The developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed transaction.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        transaction: type('string').describe(
          'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
        ),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe(
          'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EvmAccountsAddressSign: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/sign',
      tags: ['EVM Accounts'],
      summary: 'Sign hash',
      description: 'Signs an arbitrary 32 byte hash with the given EVM account.',
      successDescription: 'Successfully signed hash.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        hash: type('string').describe('The arbitrary 32 byte hash to sign.'),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the hash, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EvmAccountsAddressSignMessage: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/sign/message',
      tags: ['EVM Accounts'],
      summary: 'Sign EIP-191 message',
      description:
        'Signs an [EIP-191](https://eips.ethereum.org/EIPS/eip-191) message with the given EVM account.\n\nPer the specification, the message in the request body is prepended with `0x19 <0x45 (E)> <thereum Signed Message:\\n" + len(message)>` before being signed.',
      successDescription: 'Successfully signed message.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        message: type('string').describe('The message to sign.'),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EvmAccountsAddressSignTypedData: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/sign/typed-data',
      tags: ['EVM Accounts'],
      summary: 'Sign EIP-712 typed data',
      description:
        'Signs [EIP-712](https://eips.ethereum.org/EIPS/eip-712) typed data with the given EVM account.',
      successDescription: 'Successfully signed typed data.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        domain: EIP712DomainSchema,
        types: EIP712TypesSchema,
        primaryType: type('string').describe(
          'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
        ),
        message: type({}).describe(
          'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
        ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the typed data, as a 0x-prefixed hex string.',
        ),
      }),
    ),
  postV2EvmAccountsAddressEip7702Delegation: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/eip7702/delegation',
      tags: ['EVM Accounts'],
      summary: 'Create EIP-7702 delegation',
      description:
        'Creates an EIP-7702 delegation for an EVM EOA account, upgrading it with smart account capabilities.\n\nThis endpoint:\n- Retrieves delegation artifacts from onchain\n- Signs the EIP-7702 authorization for delegation\n- Assembles and submits a Type 4 transaction\n- Creates an associated smart account object\n\nThe delegation allows the EVM EOA to be used as a smart account, which enables batched transactions and gas sponsorship via paymaster.',
      successStatus: 201,
      successDescription: 'Delegation operation created successfully.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: EvmEip7702DelegationNetworkSchema,
        'enableSpendPermissions?': type('boolean').describe(
          'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
        ),
      }),
    )
    .output(
      type({
        delegationOperationId: type('string.uuid').describe(
          'The unique identifier for the delegation operation. Use this to poll the operation status.',
        ),
      }),
    ),
  getV2EvmEip7702DelegationOperationsDelegationOperationId: oc
    .route({
      method: 'GET',
      path: '/v2/evm/eip7702/delegation-operations/{delegationOperationId}',
      tags: ['EVM Accounts'],
      summary: 'Get EIP-7702 delegation operation by ID',
      description:
        'Returns the EIP-7702 delegation operation. Use the delegationOperationId returned by the Create EIP-7702 delegation endpoint to poll for operation completion.',
      successDescription: 'Delegation operation retrieved successfully.',
    })
    .input(type({ delegationOperationId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }))
    .output(EvmEip7702DelegationOperationSchema),
  getV2EvmSmartAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/evm/smart-accounts',
      tags: ['EVM Smart Accounts'],
      summary: 'List Smart Accounts',
      description:
        "Lists the Smart Accounts belonging to the developer's CDP Project.\nThe response is paginated, and by default, returns 20 accounts per page.",
      successDescription: 'Successfully listed Smart Accounts.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          accounts: type(EvmSmartAccountSchema).array().describe('The list of Smart Accounts.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2EvmSmartAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts',
      tags: ['EVM Smart Accounts'],
      summary: 'Create Smart Account',
      description: 'Creates a new Smart Account.',
      successStatus: 201,
      successDescription: 'Successfully created Smart Account.',
    })
    .input(
      type({
        owners: type(type('string').and(/^0x[0-9a-fA-F]{40}$/))
          .array()
          .describe(
            'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
          ),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
      }),
    )
    .output(EvmSmartAccountSchema),
  getV2EvmSmartAccountsByNameName: oc
    .route({
      method: 'GET',
      path: '/v2/evm/smart-accounts/by-name/{name}',
      tags: ['EVM Smart Accounts'],
      summary: 'Get Smart Account by name',
      description: 'Gets a Smart Account by its name.',
      successDescription: 'Successfully got Smart Account.',
    })
    .input(type({ name: type('string') }))
    .output(EvmSmartAccountSchema),
  postV2EvmAccountsImport: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/import',
      tags: ['EVM Accounts'],
      summary: 'Import EVM account',
      description:
        "Import an existing EVM account into the developer's CDP Project. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.",
      successStatus: 201,
      successDescription: 'Successfully imported EVM account.',
    })
    .input(
      type({
        encryptedPrivateKey: type('string').describe(
          "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
        ),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe('The ID of the account-level policy to apply to the account.'),
      }),
    )
    .output(EvmAccountSchema),
  postV2EvmAccountsAddressExport: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/export',
      tags: ['EVM Accounts'],
      summary: 'Export EVM account',
      description:
        "Export an existing EVM account's private key. It is important to store the private key in a secure place after it's exported.",
      successDescription: 'Successfully exported EVM account.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    ),
  postV2EvmAccountsExportByNameName: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/export/by-name/{name}',
      tags: ['EVM Accounts'],
      summary: 'Export EVM account by name',
      description:
        "Export an existing EVM account's private key by its name. It is important to store the private key in a secure place after it's exported.",
      successDescription: 'Successfully exported EVM account.',
    })
    .input(
      type({
        name: type('string'),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    ),
  getV2EvmSmartAccountsAddress: oc
    .route({
      method: 'GET',
      path: '/v2/evm/smart-accounts/{address}',
      tags: ['EVM Smart Accounts'],
      summary: 'Get Smart Account by address',
      description: 'Gets a Smart Account by its address.',
      successDescription: 'Successfully got Smart Account.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmSmartAccountSchema),
  putV2EvmSmartAccountsAddress: oc
    .route({
      method: 'PUT',
      path: '/v2/evm/smart-accounts/{address}',
      tags: ['EVM Smart Accounts'],
      summary: 'Update EVM Smart Account',
      description:
        "Updates an existing EVM smart account. Use this to update the smart account's name.",
      successDescription: 'Successfully updated EVM smart account.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
          ),
      }),
    )
    .output(EvmSmartAccountSchema),
  postV2EvmSmartAccountsAddressUserOperations: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/user-operations',
      tags: ['EVM Smart Accounts'],
      summary: 'Prepare user operation',
      description: 'Prepares a new user operation on a Smart Account for a specific network.',
      successStatus: 201,
      successDescription: 'The prepared user operation.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation.',
        ),
        'paymasterContext?': PaymasterContextSchema,
        'dataSuffix?': type('string')
          .and(/^0x[0-9a-fA-F]+$/)
          .describe(
            'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
          ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/user-operations/prepare-and-send',
      tags: ['EVM Smart Accounts'],
      summary: 'Prepare and send user operation',
      description:
        'Prepares, signs, and sends a user operation for an EVM Smart Account. This API can be used only if the owner on Smart Account is a CDP EVM Account.',
      successDescription: 'The user operation was successfully prepared, signed, and sent.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: EvmUserOperationNetworkSchema,
        calls: type(EvmCallSchema)
          .array()
          .describe('The list of calls to make from the Smart Account.'),
        'paymasterUrl?': UrlSchema.describe(
          'The URL of the paymaster to use for the user operation.',
        ),
        'paymasterContext?': PaymasterContextSchema,
      }),
    )
    .output(EvmUserOperationSchema),
  getV2EvmSmartAccountsAddressUserOperationsUserOpHash: oc
    .route({
      method: 'GET',
      path: '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}',
      tags: ['EVM Smart Accounts'],
      summary: 'Get user operation',
      description: 'Gets a user operation by its hash.',
      successDescription: 'Successfully retrieved the user operation.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}/send',
      tags: ['EVM Smart Accounts'],
      summary: 'Send user operation',
      description:
        'Sends a user operation with a signature.\nThe payload to sign must be the `userOpHash` field of the user operation. This hash should be signed directly (not using `personal_sign` or EIP-191 message hashing).\nThe signature must be 65 bytes in length, consisting of: - 32 bytes for the `r` value - 32 bytes for the `s` value - 1 byte for the `v` value (must be 27 or 28)\nIf using the CDP Paymaster, the user operation must be signed and sent within 2 minutes of being prepared.',
      successDescription: 'The sent user operation.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: type('string').and(/^0x[0-9a-fA-F]{64}$/),
        signature: type('string').describe(
          'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
        ),
      }),
    )
    .output(EvmUserOperationSchema),
  postV2EvmSmartAccountsAddressSpendPermissions: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/spend-permissions',
      tags: ['EVM Smart Accounts'],
      summary: 'Create spend permission',
      description: 'Creates a spend permission for the given smart account address.',
      successDescription: 'Successfully created spend permission.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        spender: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe(
            "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
          ),
        token: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe(
            'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
          ),
        allowance: type('string').describe(
          'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
        ),
        period: type('string').describe(
          'Time duration for resetting used allowance on a recurring basis (seconds).',
        ),
        start: type('string').describe(
          'The start time for this spend permission, in Unix seconds.',
        ),
        end: type('string').describe(
          'The expiration time for this spend permission, in Unix seconds.',
        ),
        'salt?': type('string').describe(
          'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
        ),
        'extraData?': type('string').describe('Arbitrary data to include in the permission.'),
        'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
      }),
    )
    .output(EvmUserOperationSchema),
  getV2EvmSmartAccountsAddressSpendPermissionsList: oc
    .route({
      method: 'GET',
      path: '/v2/evm/smart-accounts/{address}/spend-permissions/list',
      tags: ['EVM Smart Accounts'],
      summary: 'List spend permissions',
      description: 'Lists spend permission for the given smart account address.',
      successDescription: 'Successfully listed spend permissions.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          spendPermissions: type(SpendPermissionResponseObjectSchema)
            .array()
            .describe('The spend permissions for the smart account.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2EvmSmartAccountsAddressSpendPermissionsRevoke: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/spend-permissions/revoke',
      tags: ['EVM Smart Accounts'],
      summary: 'Revoke spend permission',
      description: 'Revokes an existing spend permission.',
      successDescription: 'Successfully revoked spend permission.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        permissionHash: type('string').describe('The hash of the spend permission to revoke.'),
        'paymasterUrl?': UrlSchema.describe('The paymaster URL of the spend permission.'),
      }),
    )
    .output(EvmUserOperationSchema),
  getV2LendVaults: oc
    .route({
      method: 'GET',
      path: '/v2/lend/vaults',
      tags: ['Lend'],
      summary: 'List vaults',
      description:
        'Lists the vaults created by the project. Use `pageSize` and `pageToken` to page through the results. Each vault includes its current metrics, when a metrics snapshot has been observed for it.',
      successDescription: 'Successfully retrieved vaults.',
    })
    .input(
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          vaults: type(VaultSchema).array().describe('The list of vaults created by the project.'),
        }).describe('Response containing a list of vaults.'),
      ).and(ListResponseSchema),
    ),
  getV2LendVaultsVaultId: oc
    .route({
      method: 'GET',
      path: '/v2/lend/vaults/{vaultId}',
      tags: ['Lend'],
      summary: 'Get a vault',
      description:
        'Retrieves a vault created by the project, including its current metrics such as APY and TVL.',
      successDescription: 'Successfully retrieved the vault.',
    })
    .input(type({ vaultId: VaultIdSchema }))
    .output(VaultSchema),
  getV2LendPositions: oc
    .route({
      method: 'GET',
      path: '/v2/lend/positions',
      tags: ['Lend'],
      summary: 'List lend positions',
      description:
        "Lists non-zero lend positions for an EVM account or EVM Smart Account in the project. Each position reports the account's vault share balance and its current value in the vault's underlying asset.\nWhen `vaultIds` is omitted, only vaults where the address received shares through a Lend deposit are listed. Shares received any other way are not discovered, including transfers, deposits made outside the Lend deposit APIs, and fee shares CDP distributes to a vault's fee recipient, so an empty list does not mean the address holds no shares. Supply `vaultIds` to read specific project-owned vaults.\nPositions are ordered by vault ID. `pageSize` defaults to 20 and must be between 1 and 100. Keep the address and vault filter unchanged when following `nextPageToken`. Each page fetches fresh balances, so positions and balances may change between page requests as deposits, withdrawals, or yield accrual occur.",
      successDescription: 'Successfully listed lend positions.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        'vaultIds?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(VaultIdSchema).array())
              .and(type('1 <= unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          lendPositions: type(LendPositionSchema)
            .array()
            .describe('The lend positions on this page. Empty when no matching positions remain.'),
        }).describe(
          'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
        ),
      ).and(ListResponseSchema),
    ),
  postV2EvmAccountsAddressLendRedeemFees: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/lend/redeem-fees',
      tags: ['Lend'],
      summary: 'Redeem vault fees with an EVM account',
      description:
        "Redeems every vault share held by the vault's fee recipient EVM account for the vault's underlying asset (e.g. USDC). The account must be the vault's fee recipient.\nCDP periodically distributes each vault's accrued fees to its fee recipient as vault shares. This API redeems the account's full share balance, including any shares from the account's own deposits into the vault, so use a dedicated fee recipient account.\nThe account signs an EIP-2612 permit over its vault shares, and the share approval and redemption are executed in a single transaction.\nFor fee recipients that are EVM Smart Accounts, use `redeemVaultFeesWithEvmSmartAccount` instead.",
      successDescription: 'Successfully broadcast the fee redemption.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EoaVaultRedeemFeesResponseSchema),
  postV2EvmSmartAccountsAddressLendRedeemFees: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/lend/redeem-fees',
      tags: ['Lend'],
      summary: 'Redeem vault fees with an EVM Smart Account',
      description:
        "Redeems every vault share held by the vault's fee recipient EVM Smart Account for the vault's underlying asset (e.g. USDC). The Smart Account must be the vault's fee recipient, and its owner must be a CDP EVM account.\nCDP periodically distributes each vault's accrued fees to its fee recipient as vault shares. This API redeems the Smart Account's full share balance, including any shares from the Smart Account's own deposits into the vault, so use a dedicated fee recipient Smart Account.\nThe share approval and redemption are batched into a single user operation.\nFor fee recipients that are EVM accounts, use `redeemVaultFeesWithEvmAccount` instead.",
      successDescription: 'Successfully broadcast the fee redemption user operation.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(SmartAccountVaultRedeemFeesResponseSchema),
  postV2EvmAccountsAddressLendDeposit: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/lend/deposit',
      tags: ['Lend'],
      summary: 'Deposit into a vault with an EVM account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an EVM account into a vault. The account signs an EIP-2612 permit authorizing the deposit, and the token approval and deposit are executed in a single transaction. The transaction hash is returned in the response.\nFor deposits from EVM Smart Accounts, use `depositToVaultWithEvmSmartAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      successDescription: 'Successfully broadcast the deposit.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EoaVaultDepositResponseSchema),
  postV2EvmSmartAccountsAddressLendDeposit: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/lend/deposit',
      tags: ['Lend'],
      summary: 'Deposit into a vault with an EVM Smart Account',
      description:
        'Deposits the vault\'s underlying asset (e.g. USDC) from an EVM Smart Account into a vault. The Smart Account\'s owner must be a CDP EVM account. The token approval and deposit are batched into a single user operation, whose hash is returned in `userOpHash`.\nBecause the approval and deposit execute atomically in a single user operation, no share-price guard is required.\nPoll `getUserOperation` until the user operation reaches a terminal status.\nFor deposits from EVM accounts, use `depositToVaultWithEvmAccount` instead.\nThe `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset.',
      successDescription:
        'Successfully broadcast the deposit user operation. Poll `getUserOperation` for its status.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(SmartAccountVaultDepositResponseSchema),
  postV2EvmAccountsAddressLendWithdraw: oc
    .route({
      method: 'POST',
      path: '/v2/evm/accounts/{address}/lend/withdraw',
      tags: ['Lend'],
      summary: 'Withdraw from a vault with an EVM account',
      description:
        'Withdraws the vault\'s underlying asset (e.g. USDC) from an EVM account\'s position in a vault. The account signs an EIP-2612 permit over its vault shares authorizing the withdrawal, and the share approval and withdrawal are executed in a single transaction. The transaction hash is returned in the response.\nFor withdrawals from EVM Smart Accounts, use `withdrawFromVaultWithEvmSmartAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., "1.5", "25.50") in the standard unit denomination of the vault\'s underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.',
      successDescription: 'Successfully broadcast the withdrawal.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EoaVaultWithdrawResponseSchema),
  postV2EvmSmartAccountsAddressLendWithdraw: oc
    .route({
      method: 'POST',
      path: '/v2/evm/smart-accounts/{address}/lend/withdraw',
      tags: ['Lend'],
      summary: 'Withdraw from a vault with an EVM Smart Account',
      description:
        "Withdraws the vault's underlying asset (e.g. USDC) from an EVM Smart Account's position in a vault. The Smart Account's owner must be a CDP EVM account. The share approval and withdrawal are batched into a single user operation, whose hash is returned in `userOpHash`.\nThe withdrawal reverts if the vault's share price moves beyond `maxSlippageBps` before the user operation is included onchain.\nPoll `getUserOperation` until the user operation reaches a terminal status.\nFor withdrawals from EVM accounts, use `withdrawFromVaultWithEvmAccount` instead.\nProvide either `amount` or `withdrawAll: true`. The `amount` field accepts human-readable amounts as decimal strings (e.g., \"1.5\", \"25.50\") in the standard unit denomination of the vault's underlying asset. Set `withdrawAll` to `true` to withdraw the entire position: every vault share held by the account is redeemed, so no residual shares remain from interest that accrues before execution.",
      successDescription:
        'Successfully broadcast the withdrawal user operation. Poll `getUserOperation` for its status.',
    })
    .input(type({ address: type('string').and(/^0x[0-9a-fA-F]{40}$/) }))
    .output(SmartAccountVaultWithdrawResponseSchema),
  getV2EvmSwapsQuote: oc
    .route({
      method: 'GET',
      path: '/v2/evm/swaps/quote',
      tags: ['EVM Swaps'],
      summary: 'Get swap price estimate',
      description: 'Get a price estimate for a swap between two tokens on an EVM network.',
      successDescription: 'A price estimate for the swap.',
    })
    .input(
      type({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        'signerAddress?': SignerAddressSchema,
        'gasPrice?': GasPriceSchema,
        'slippageBps?': SlippageBpsSchema,
      }),
    )
    .output(GetSwapPriceResponseWrapperSchema),
  postV2EvmSwaps: oc
    .route({
      method: 'POST',
      path: '/v2/evm/swaps',
      tags: ['EVM Swaps'],
      summary: 'Create swap quote',
      description:
        'Create a swap quote, which includes the payload to sign as well as the transaction data needed to execute the swap. The developer is responsible for signing the payload and submitting the transaction to the network in order to execute the swap.',
      successStatus: 201,
      successDescription: 'Successfully created swap quote.',
    })
    .input(
      type({
        network: EvmSwapsNetworkSchema,
        toToken: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe('The 0x-prefixed contract address of the token to receive.'),
        fromToken: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe('The 0x-prefixed contract address of the token to send.'),
        fromAmount: type('string')
          .and(/^\d+$/)
          .describe(
            'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
          ),
        taker: type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe(
            'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
          ),
        'signerAddress?': type('string')
          .and(/^0x[a-fA-F0-9]{40}$/)
          .describe(
            'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
          ),
        'gasPrice?': type('string')
          .and(/^\d+$/)
          .describe(
            'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
          ),
        'slippageBps?': type('number.integer >= 0 & number.integer <= 10000').describe(
          'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
        ),
      }),
    )
    .output(CreateSwapQuoteResponseWrapperSchema),
  getV2EvmTokenBalancesNetworkAddress: oc
    .route({
      method: 'GET',
      path: '/v2/evm/token-balances/{network}/{address}',
      tags: ['EVM Token Balances'],
      summary: 'List EVM token balances',
      description:
        'Lists the token balances of an EVM address on a given network. The balances include ERC-20 tokens and the native gas token (usually ETH). The response is paginated, and by default, returns 20 balances per page.\n\nCalls to the `base` and `base-sepolia` networks offer:\n  * 99.5% < 2 second freshness from chain tip for new tokens on an address.\n  * 99.5% < 2 second freshness from chain tip for balance data.\n\nCalls to the `ethereum` network offer:\n  * 99% < 30 second freshness from chain tip for new tokens on an address.\n  * 99% < 2 second freshness from chain tip for balance data.',
      successDescription: 'Successfully listed token balances.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2EvmFaucet: oc
    .route({
      method: 'POST',
      path: '/v2/evm/faucet',
      tags: ['Faucets'],
      summary: 'Request funds on EVM test networks',
      description:
        'Request funds from the CDP Faucet on supported EVM test networks.\n\nFaucets are available for ETH, USDC, EURC, and cbBTC on Base Sepolia and Ethereum Sepolia, and for ETH only on Ethereum Hoodi.\n\nTo prevent abuse, we enforce rate limits within a rolling 24-hour window to control the amount of funds that can be requested.\nThese limits are applied at both the CDP User level and the blockchain address level.\nA single blockchain address cannot exceed the specified limits, even if multiple users submit requests to the same address.\n\n| Token | Amount per Faucet Request |Rolling 24-hour window Rate Limits|\n|:-----:|:-------------------------:|:--------------------------------:|\n| ETH   | 0.0001 ETH                | 0.1 ETH                          |\n| USDC  | 1 USDC                    | 10 USDC                          |\n| EURC  | 1 EURC                    | 10 EURC                          |\n| cbBTC | 0.0001 cbBTC              | 0.001 cbBTC                      |\n',
      successDescription: 'Successfully requested funds.',
    })
    .input(
      type({
        network: type("'base-sepolia' | 'ethereum-sepolia' | 'ethereum-hoodi'").describe(
          'The network to request funds from.',
        ),
        address: type('string')
          .and(/^0x[0-9a-fA-F]{40}$/)
          .describe('The address to request funds to, which is a 0x-prefixed hexadecimal string.'),
        token: type("'eth' | 'usdc' | 'eurc' | 'cbbtc'").describe(
          'The token to request funds for.',
        ),
      }),
    )
    .output(
      type({
        transactionHash: type('string').describe(
          'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
        ),
      }),
    ),
  getV2PolicyEnginePolicies: oc
    .route({
      method: 'GET',
      path: '/v2/policy-engine/policies',
      tags: ['Policy Engine'],
      summary: 'List policies',
      description:
        "Lists the project's policies by default, or the entity's policies when `groupType=entity`. Use the `scope` parameter to filter the policies by scope.\nThe response is paginated, and by default, returns 20 policies per page.",
      successDescription: 'Successfully listed policies.',
    })
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'scope?': type("'project' | 'account'"),
      }),
    )
    .output(
      type(type({ policies: type(PolicySchema).array().describe('The list of policies.') })).and(
        ListResponseSchema,
      ),
    ),
  postV2PolicyEnginePolicies: oc
    .route({
      method: 'POST',
      path: '/v2/policy-engine/policies',
      tags: ['Policy Engine'],
      summary: 'Create policy',
      description: 'Create a policy that can be used to govern the behavior of accounts.',
      successStatus: 201,
      successDescription: 'Successfully created policy.',
    })
    .input(
      type({
        'groupType?': PolicyGroupTypeSchema,
        scope: type("'project' | 'account'").describe('The scope of the policy.'),
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
          ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema),
  postV2PolicyEngineSimulate: oc
    .route({
      method: 'POST',
      path: '/v2/policy-engine/simulate',
      tags: ['Policy Engine'],
      summary: 'Simulate policies',
      description:
        "Simulates policy evaluation for one operation against the project's current policies and returns the `action` the real operation would take, the rule that decided it, and the first unmet criterion of every rule that did not match.  Nothing is signed, broadcast, or persisted, and gas and nonce are not populated: the transaction is evaluated as submitted.\nEach unmet criterion (`observed`) and each matched-rule criterion (`observations`) can include the value observed in the request, with messages and decoded arguments returned up to their documented size limits.\nRate-limiting criteria are read but not consumed. `netUSDChange` criteria run transaction simulation, and pass successfully on testnets, as in the real operation. The result is a snapshot: policies, rate-limit counters, or chain state may change before a real call.\nA policy rejection returns `200` with `action: reject`; this endpoint never returns `policy_violation`. A criterion that cannot be evaluated for this  input returns `422`.",
      successDescription: 'Policy simulation result.',
    })
    .input(type({ 'groupType?': PolicyGroupTypeSchema }))
    .output(PolicySimulationResultSchema),
  getV2PolicyEnginePoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/v2/policy-engine/policies/{policyId}',
      tags: ['Policy Engine'],
      summary: 'Get policy by ID',
      description: 'Get a policy by its ID.',
      successDescription: 'Successfully retrieved policy.',
    })
    .input(
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'groupType?': PolicyGroupTypeSchema,
      }),
    )
    .output(PolicySchema),
  putV2PolicyEnginePoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/v2/policy-engine/policies/{policyId}',
      tags: ['Policy Engine'],
      summary: 'Update policy',
      description:
        'Updates a policy by its ID. This will have the effect of applying the updated policy to all accounts that are currently using it.',
      successDescription: 'Successfully updated policy.',
    })
    .input(
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'groupType?': PolicyGroupTypeSchema,
        'description?': type('string')
          .and(/^[A-Za-z0-9 ,.]{1,50}$/)
          .describe(
            'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
          ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema),
  deleteV2PolicyEnginePoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/v2/policy-engine/policies/{policyId}',
      tags: ['Policy Engine'],
      summary: 'Delete policy',
      description:
        'Delete a policy by its ID. This will have the effect of removing the policy from all accounts that are currently using it.',
      successStatus: 204,
      successDescription: 'Successfully deleted policy.',
    })
    .input(
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'groupType?': PolicyGroupTypeSchema,
      }),
    ),
  postV2PolicyEnginePoliciesPolicyIdPause: oc
    .route({
      method: 'POST',
      path: '/v2/policy-engine/policies/{policyId}/pause',
      tags: ['Policy Engine'],
      summary: 'Pause policy',
      description:
        'Pause a policy so it is skipped during evaluation as if it were not attached. The policy keeps its ID, scope, and rules. If already paused, this returns the policy with the original pausedAt and replaces resumeAt with the requested time, or clears resumeAt if no time is supplied.',
      successDescription: 'Successfully paused policy.',
    })
    .input(
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'groupType?': PolicyGroupTypeSchema,
        'resumeAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
        ),
      }),
    )
    .output(PolicySchema),
  postV2PolicyEnginePoliciesPolicyIdResume: oc
    .route({
      method: 'POST',
      path: '/v2/policy-engine/policies/{policyId}/resume',
      tags: ['Policy Engine'],
      summary: 'Resume policy',
      description:
        'Resume a paused policy so its existing ID, scope, and rules are immediately enforced again. Resuming an active policy returns it unchanged.',
      successDescription: 'Successfully resumed policy.',
    })
    .input(
      type({
        policyId: type('string').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'groupType?': PolicyGroupTypeSchema,
      }),
    )
    .output(PolicySchema),
  getV2SolanaAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/solana/accounts',
      tags: ['Solana Accounts'],
      summary: 'List Solana accounts',
      description:
        'Lists the Solana accounts belonging to the developer.\nThe response is paginated, and by default, returns 20 accounts per page.\n\nIf a name is provided, the response will contain only the account with that name.',
      successDescription: 'Successfully listed Solana accounts.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          accounts: type(SolanaAccountSchema).array().describe('The list of Solana accounts.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2SolanaAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts',
      tags: ['Solana Accounts'],
      summary: 'Create Solana account',
      description: 'Creates a new Solana account.',
      successStatus: 201,
      successDescription: 'Successfully created Solana account.',
    })
    .input(
      type({
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe('The ID of the account-level policy to apply to the account.'),
      }),
    )
    .output(SolanaAccountSchema),
  getV2SolanaAccountsAddress: oc
    .route({
      method: 'GET',
      path: '/v2/solana/accounts/{address}',
      tags: ['Solana Accounts'],
      summary: 'Get Solana account by address',
      description: 'Gets a Solana account by its address.',
      successDescription: 'Successfully got Solana account.',
    })
    .input(type({ address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) }))
    .output(SolanaAccountSchema),
  putV2SolanaAccountsAddress: oc
    .route({
      method: 'PUT',
      path: '/v2/solana/accounts/{address}',
      tags: ['Solana Accounts'],
      summary: 'Update Solana account',
      description:
        "Updates an existing Solana account. Use this to update the account's name or account-level policy.",
      successDescription: 'Successfully updated Solana account.',
    })
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
          ),
        'accountPolicy?': type('string')
          .and(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .describe(
            'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
          ),
      }),
    )
    .output(SolanaAccountSchema),
  getV2SolanaAccountsByNameName: oc
    .route({
      method: 'GET',
      path: '/v2/solana/accounts/by-name/{name}',
      tags: ['Solana Accounts'],
      summary: 'Get Solana account by name',
      description: 'Gets a Solana account by its name.',
      successDescription: 'Successfully got Solana account.',
    })
    .input(type({ name: type('string') }))
    .output(SolanaAccountSchema),
  postV2SolanaAccountsImport: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/import',
      tags: ['Solana Accounts'],
      summary: 'Import Solana account',
      description:
        "Import an existing Solana account into the developer's CDP Project. This API should be called from the [CDP SDK](https://github.com/coinbase/cdp-sdk) to ensure that the associated private key is properly encrypted.",
      successStatus: 201,
      successDescription: 'Successfully imported Solana account.',
    })
    .input(
      type({
        encryptedPrivateKey: type('string').describe(
          "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
        ),
        'name?': type('string')
          .and(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .describe(
            "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
          ),
      }),
    )
    .output(SolanaAccountSchema),
  postV2SolanaAccountsAddressExport: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/{address}/export',
      tags: ['Solana Accounts'],
      summary: 'Export Solana account',
      description:
        "Export an existing Solana account's private key. It is important to store the private key in a secure place after it's exported.",
      successDescription: 'Successfully exported Solana account.',
    })
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    ),
  postV2SolanaAccountsExportByNameName: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/export/by-name/{name}',
      tags: ['Solana Accounts'],
      summary: 'Export Solana account by name',
      description:
        "Export an existing Solana account's private key by its name. It is important to store the private key in a secure place after it's exported.",
      successDescription: 'Successfully exported Solana account.',
    })
    .input(
      type({
        name: type('string'),
        exportEncryptionKey: type('string').describe(
          'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
        ),
      }),
    )
    .output(
      type({
        encryptedPrivateKey: type('string').describe(
          'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
        ),
      }),
    ),
  postV2SolanaAccountsAddressSignTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/{address}/sign/transaction',
      tags: ['Solana Accounts'],
      summary: 'Sign transaction',
      description:
        'Signs a transaction with the given Solana account.\nThe unsigned transaction should be serialized into a byte array and then encoded as base64.\n\n**Transaction types**\n\nThe following transaction types are supported:\n* [Legacy transactions](https://solana-labs.github.io/solana-web3.js/classes/Transaction.html)\n* [Versioned transactions](https://solana-labs.github.io/solana-web3.js/classes/VersionedTransaction.html)\n\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed transaction.',
    })
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        'network?': type("'solana' | 'solana-devnet'").describe(
          'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
        ),
        transaction: type('string').describe('The base64 encoded transaction to sign.'),
      }),
    )
    .output(
      type({
        signedTransaction: type('string').describe('The base64 encoded signed transaction.'),
      }),
    ),
  postV2SolanaAccountsAddressSignMessage: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/{address}/sign/message',
      tags: ['Solana Accounts'],
      summary: 'Sign message',
      description:
        "Signs an arbitrary message with the given Solana account.\n\n**WARNING:** Never sign a message that you didn't generate, as it can be an arbitrary transaction. For example, it might send all of your funds to an attacker.",
      successDescription: 'Successfully signed message.',
    })
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        message: type('string').describe('The arbitrary message to sign.'),
        'encoding?': type("'utf8' | 'base64'").describe(
          'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
        ),
      }),
    )
    .output(
      type({
        signature: type('string').describe(
          'The signature of the message, as a base58 encoded string.',
        ),
      }),
    ),
  postV2SolanaAccountsSendTransaction: oc
    .route({
      method: 'POST',
      path: '/v2/solana/accounts/send/transaction',
      tags: ['Solana Accounts'],
      summary: 'Send Solana transaction',
      description:
        'Signs and sends a single Solana transaction using multiple Solana accounts. The transaction may contain contain several instructions, each of which may require signatures from different account keys.\n\nThe transaction should be serialized into a byte array and base64 encoded. The API handles recent blockhash management and fee estimation, leaving the developer to provide only the minimal set of fields necessary to send the transaction.\n\n**Transaction types**\n\nThe following transaction types are supported:\n* [Legacy transactions](https://solana.com/developers/guides/advanced/versions#current-transaction-versions)\n* [Versioned transactions](https://solana.com/developers/guides/advanced/versions)\n\n**Instruction Batching**\n\nTo batch multiple operations, include multiple instructions within a single transaction. All instructions within a transaction are executed atomically - if any instruction fails, the entire transaction fails and is rolled back.\n\n**Network Support**\n\nThe following Solana networks are supported:\n* `solana` - Solana Mainnet\n* `solana-devnet` - Solana Devnet\n\nThe developer is responsible for ensuring that the unsigned transaction is valid, as the API will not validate the transaction.',
      successDescription: 'Successfully signed and sent transaction.',
    })
    .input(
      type({
        network: type("'solana' | 'solana-devnet'").describe(
          'The Solana network to send the transaction to.',
        ),
        transaction: type('string').describe(
          'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
        ),
        'useCdpSponsor?': type('boolean').describe(
          'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
        ),
      }),
    )
    .output(
      type({
        transactionSignature: type('string').describe('The base58 encoded transaction signature.'),
      }),
    ),
  postV2SolanaFaucet: oc
    .route({
      method: 'POST',
      path: '/v2/solana/faucet',
      tags: ['Faucets'],
      summary: 'Request funds on Solana devnet',
      description:
        'Request funds from the CDP Faucet on Solana devnet.\n\nFaucets are available for SOL, USDC, and CBTUSD.\n\nTo prevent abuse, we enforce rate limits within a rolling 24-hour window to control the amount of funds that can be requested.\nThese limits are applied at both the CDP Project level and the blockchain address level.\nA single blockchain address cannot exceed the specified limits, even if multiple users submit requests to the same address.\n\n| Token  | Amount per Faucet Request |Rolling 24-hour window Rate Limits|\n|:-----: |:-------------------------:|:--------------------------------:|\n| SOL    | 0.00125 SOL               | 0.0125 SOL                       |\n| USDC   | 1 USDC                    | 10 USDC                          |\n| CBTUSD | 1 CBTUSD                  | 10 CBTUSD                        |\n',
      successDescription: 'Successfully requested funds.',
    })
    .input(
      type({
        address: type('string')
          .and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .describe('The address to request funds to, which is a base58-encoded string.'),
        token: type("'sol' | 'usdc' | 'cbtusd'").describe('The token to request funds for.'),
      }),
    )
    .output(
      type({
        transactionSignature: type('string').describe(
          'The signature identifying the transaction that requested the funds.',
        ),
      }),
    ),
  getV2SolanaTokenBalancesNetworkAddress: oc
    .route({
      method: 'GET',
      path: '/v2/solana/token-balances/{network}/{address}',
      tags: ['Solana Token Balances'],
      summary: 'List Solana token balances',
      description:
        'Lists the token balances of a Solana address on a given network. The balances include SPL tokens and the native SOL token. The response is paginated, and by default, returns 20 balances per page.\n\n**Note:** This endpoint is still under development and does not yet provide strong availability or freshness guarantees. Freshness and availability of new token balances will improve over the coming weeks.',
      successDescription: 'Successfully listed token balances.',
    })
    .input(
      type({
        address: type('string').and(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: ListSolanaTokenBalancesNetworkSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          balances: type(SolanaTokenBalanceSchema)
            .array()
            .describe('The list of Solana token balances.'),
        }),
      ).and(ListResponseSchema),
    ),
  postV2DataQueryRun: oc
    .route({
      method: 'POST',
      path: '/v2/data/query/run',
      tags: ['SQL API'],
      summary: 'Run SQL Query',
      description:
        'Run a read-only SQL query against indexed blockchain data including transactions, events, and decoded logs.\n\nThis endpoint provides direct SQL access to comprehensive blockchain data across supported networks.\n\nQueries are executed against optimized data structures for high-performance analytics.\n\n### Allowed Queries\n\n  - Standard SQL syntax (CoinbaSeQL dialect, based on ClickHouse dialect)\n  - Read-only queries (SELECT statements)\n  - No DDL or DML operations\n  - Query that follow limits (defined below)\n\n### Supported Networks\n\n  - Base Mainnet: `base`\n  - Base Sepolia: `base_sepolia`\n  - Solana Mainnet: `solana`\n  - Hyperevm Mainnet: `hyperevm`\n\n### Supported Tables\n\nThe below tables are supported for `base` and `base_sepolia` networks.\n\n  | Table | Description |\n  | --- | --- |\n  | `<network>.events` | Decoded event logs with parameters, event signature, topics, and more. |\n  | `<network>.transactions` | Transaction data including hash, block number, and gas usage. |\n  | `<network>.blocks` | Block information. |\n  | `<network>.encoded_logs` | Encoded log data for event logs that cannot be decoded by our event decoder (ex: log0 opcode). |\n  | `<network>.decoded_user_operations` | Decoded user operations data including hash, block number, gas usage, builder codes, entrypoint version, and more. |\n  | `<network>.transaction_attributions` | Information about the attributions of a transaction to a builder and associated builder codes. |\n\n  Following the above, the valid tables on Base Mainnet are `base.events`, `base.transactions`, `base.blocks`, `base.encoded_logs`, `base.decoded_user_operations`, and `base.transaction_attributions`.\n\nSeparately, there is a limited set of tables supported for `solana` and `hyperevm` networks:\n\n  | Table | Description |\n  | --- | --- |\n  | `solana.instructions` | Solana instruction call data including program ID, instruction data, and more. Currently supports just Token2022 and SPL Token programs. |\n  | `hyperevm.events` | Hyperevm decoded event logs with parameters, event signature, topics, and more. Currently supports just B20 events. |\n\n### Query Limits\n\n  - Maximum result set: 50,000 rows\n  - Maximum query length: 10,000 characters\n  - Maximum on-disk data to read: 100GB\n  - Maximum memory usage: 15GB\n  - Query timeout: 30 seconds\n  - Maximum JOINs: 12\n\n### Query Caching\n\nBy default, each query result is returned from cache so long as the result is from an identical query and less than 750ms old. This freshness tolerance can be modified upwards, to a maximum of 900000ms (i.e. 900s, 15m).\nThis can be helpful for users who wish to reduce expensive calls to the SQL API by reusing cached results.\n',
      successDescription: 'Query run successfully.',
    })
    .input(OnchainDataQuerySchema)
    .output(OnchainDataResultSchema),
  getV2DataQueryGrammar: oc
    .route({
      method: 'GET',
      path: '/v2/data/query/grammar',
      tags: ['SQL API'],
      summary: 'Get SQL grammar',
      description:
        'Retrieve the SQL grammar for the SQL API.\n\nThe SQL queries that are supported by the SQL API are defined in ANTLR4 grammar which is evaluated by server before executing the query. This ensures the safety and soundness of the SQL query before execution.\n\nThis endpoint returns the ANTLR4 grammar that is used to evaluate the SQL queries so that developers can understand the SQL API and build SQL queries with high confidence and correctness.\n\nLLMs interact well with ANTLR4 grammar. You can feed the grammar directly into the LLMs to help generate SQL queries.\n',
      successDescription: 'SQL grammar retrieved successfully.',
    })
    .output(type('string').describe('The ANTLR4 grammar for the SQL API.')),
  getV2DataQuerySchema: oc
    .route({
      method: 'GET',
      path: '/v2/data/query/schema',
      tags: ['SQL API'],
      summary: 'Get schema details',
      description:
        "Retrieve the schema information for the available tables in the SQL API's indexed data.\n\nThis includes table names, column definitions, data types, and indexed fields.\n",
      successDescription: 'Schema information retrieved successfully.',
    })
    .input(
      type({
        'database?': type("'base' | 'base_sepolia' | 'solana' | 'hyperevm'"),
        'table?': type('string'),
      }),
    )
    .output(OnchainDataSchemaResponseSchema),
  getV2DataEvmTokenOwnershipNetworkAddress: oc
    .route({
      method: 'GET',
      path: '/v2/data/evm/token-ownership/{network}/{address}',
      tags: ['Onchain Data'],
      summary: 'List token addresses for account',
      description:
        'Retrieve all ERC-20 token contract addresses that an account has ever received tokens from.\nAnalyzes transaction history to discover token interactions.\n',
      successDescription: 'Token addresses retrieved successfully.',
    })
    .input(
      type({
        network: type("'base' | 'base-sepolia'"),
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
      }),
    )
    .output(AccountTokenAddressesResponseSchema),
  getV2DataEvmTokenBalancesNetworkAddress: oc
    .route({
      method: 'GET',
      path: '/v2/data/evm/token-balances/{network}/{address}',
      tags: ['Onchain Data'],
      summary: 'List EVM token balances',
      description:
        'Lists the token balances of an EVM address on a given network. The balances include ERC-20 tokens and the native gas token (usually ETH). The response is paginated, and by default, returns 20 balances per page.\n\nCalls to the `base` and `base-sepolia` networks offer:\n  * 99.5% < 2 second freshness from chain tip for new tokens on an address.\n  * 99.5% < 2 second freshness from chain tip for balance data.\n\nCalls to the `ethereum` network offer:\n  * 99% < 30 second freshness from chain tip for new tokens on an address.\n  * 99% < 2 second freshness from chain tip for balance data.',
      successDescription: 'Successfully listed token balances.',
    })
    .input(
      type({
        address: type('string').and(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          balances: type(TokenBalanceSchema).array().describe('The list of EVM token balances.'),
        }),
      ).and(ListResponseSchema),
    ),
  getV2DataWebhooksSubscriptions: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions',
      tags: ['Webhooks'],
      summary: 'List webhook subscriptions',
      description:
        'Retrieve a paginated list of webhook subscriptions for the authenticated project.\nReturns subscriptions for all CDP product events (onchain, onramp/offramp, wallet, etc.)\nin descending order by creation time.\n\n### Use Cases\n- Monitor all active webhook subscriptions across CDP products\n- Audit webhook configurations\n- Manage subscription lifecycle\n',
      successDescription: 'Webhook subscriptions retrieved successfully.',
    })
    .input(
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': type('string'),
      }),
    )
    .output(WebhookSubscriptionListResponseSchema),
  postV2DataWebhooksSubscriptions: oc
    .route({
      method: 'POST',
      path: '/v2/data/webhooks/subscriptions',
      tags: ['Webhooks'],
      summary: 'Create webhook subscription',
      description:
        'Subscribe to real-time events across CDP products. A webhook subscription provides a `targetURL` and other relevant endpoint configuration to enable receiving webhooks when events occur.\n\nAn entity can have up to 100 webhook subscriptions. Once this limit is reached, new webhook subscription creation requests return a `400` error with `errorType: subscription_limit_exceeded`.\n\n### Webhook Signature Verification\n\nAll webhooks include an HMAC-SHA256 signed header for security. The signature is signed with the secret that is returned in the `secret` field when creating a subscription.\n\nDo not lose the secret, as you will not be able to recreate it. If you lose the secret, you will need to create a new subscription.\n\nSee the [verification guide](https://docs.cdp.coinbase.com/onramp-&-offramp/webhooks#webhook-signature-verification) for implementation details.\n',
      successStatus: 201,
      successDescription: 'Webhook subscription created successfully.',
    })
    .input(WebhookSubscriptionRequestSchema)
    .output(WebhookSubscriptionResponseSchema),
  getV2DataWebhooksSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}',
      tags: ['Webhooks'],
      summary: 'Get webhook subscription',
      description:
        'Retrieve detailed information about a specific webhook subscription including\nconfiguration, status, creation timestamp, and webhook signature secret.\n\n### Response Includes\n- Subscription configuration and filters\n- Target URL and custom headers\n- Webhook signature secret for verification\n- Creation timestamp and status\n',
      successDescription: 'Webhook subscription details retrieved successfully.',
    })
    .input(type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) }))
    .output(WebhookSubscriptionResponseSchema),
  putV2DataWebhooksSubscriptionsSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}',
      tags: ['Webhooks'],
      summary: 'Update webhook subscription',
      description:
        "Update an existing webhook subscription's configuration including\nevent types, target URL, filtering criteria, and enabled status.\nAll required fields must be provided, even if they are not being changed.\n\n### Common Updates\n- Change target URL or headers\n- Add/remove event type filters\n- Update multi-label filtering criteria\n- Enable/disable subscription\n",
      successDescription: 'Webhook subscription updated successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'description?': WebhookDescriptionSchema,
        eventTypes: type(EventTypeSchema)
          .array()
          .describe(
            'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
          ),
        isEnabled: type('boolean').describe('Whether the subscription is enabled.'),
        target: WebhookTargetSchema,
        'metadata?': WebhookMetadataSchema,
        'labels?': WebhookRequestLabelsSchema,
      }),
    )
    .output(WebhookSubscriptionResponseSchema),
  deleteV2DataWebhooksSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}',
      tags: ['Webhooks'],
      summary: 'Delete webhook subscription',
      description:
        'Permanently delete a webhook subscription and stop all event deliveries.\nThis action cannot be undone.\n\n### Important Notes\n- All webhook deliveries will cease immediately\n- Subscription cannot be recovered after deletion\n- Consider disabling instead of deleting for temporary pauses\n',
      successStatus: 204,
      successDescription: 'Webhook subscription deleted successfully.',
    })
    .input(type({ subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/) })),
  getV2DataWebhooksSubscriptionsSubscriptionIdEvents: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}/events',
      tags: ['Webhooks'],
      summary: 'List webhook subscription events',
      description:
        '**Deprecation Notice:** This endpoint is deprecated in favor of `GET /v2/data/webhooks/subscriptions/{subscriptionId}/matches`.\nUse `GET /v2/data/webhooks/subscriptions/{subscriptionId}/matches` for a richer history of events delivered to a webhook subscription.\n\nRetrieve webhook event delivery attempts for a specific subscription.\nReturns event deliveries in descending order by creation time (newest first),\nincluding delivery status, retry count, and response details.\n\n### Use Cases\n- Debug webhook delivery failures and inspect response codes\n- Monitor delivery status and retry counts\n- Audit event delivery history for a subscription\n- Verify that expected events were sent to webhook URLs\n\n### Filtering\nUse optional query parameters to narrow results:\n- `eventId` — find a specific event by ID\n- `minCreatedAt` / `maxCreatedAt` — filter by time range\n- `eventTypeNames` — filter by event type (comma-separated)\n\n**Note:** Results are limited to the 50 most recent events (newest first). No pagination is supported.\n',
      deprecated: true,
      successDescription: 'Webhook events retrieved successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'eventId?': type('string.uuid'),
        'minCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTypeNames?': type('string'),
      }),
    )
    .output(WebhookEventListResponseSchema),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatches: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}/matches',
      tags: ['Webhooks'],
      summary: 'List webhook subscription matched events',
      description:
        "Retrieve webhook events that match the `subscriptionId` specified.\n\nReturns matches in descending order by creation time (newest first), including delivery status, retry count, next attempt time, and response details.\n\nOnly matched events are returned. Matched events are events that **both**:\n  * Have the same `eventType` as defined in the subscription's list of `eventTypes`.\n  * Match all `labels` defined in the subscription's `labels`.\n\nIf an event didn't match the subscription's `labels` or `eventTypes`, it will not be returned by this endpoint.\n\n### Use Cases\n\n- View all events for a subscription to inspect subscription health\n- Confirm that a `target` URL received all matched events successfully\n\nUse `eventId` to find all matches for a specific event, including replays.\n\nUse `status` to return only matches in a given delivery state, such as `retrying` matches that need attention.\n\nUse `pageSize` to control the number of matched events returned and `pageToken` to retrieve subsequent pages.\n",
      successDescription: 'Webhook events retrieved successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
        'eventId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'minCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxCreatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventTypes?': type('string'),
        'status?': WebhookMatchStatusSchema,
      }),
    )
    .output(WebhookMatchListResponseSchema),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}/matches/{matchId}',
      tags: ['Webhooks'],
      summary: 'Get webhook subscription matched event',
      description:
        'Retrieve a specific webhook matched event for a subscription, including its payload,\ndelivery state, attempt count, and latest delivery attempt details.\n',
      successDescription: 'Webhook matched event retrieved successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        matchId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    )
    .output(WebhookMatchResponseSchema),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries',
      tags: ['Webhooks'],
      summary: 'List webhook subscription deliveries',
      description:
        'Retrieve a paginated list of delivery attempts for a webhook subscription, ordered by `attemptedAt` in descending order (most recent first).\n\nEach delivery represents one attempt to the `target` URL, including its attempt number and outcome.\n\nUse `matchId` to filter attempts for a specific matched event.\n',
      successDescription: 'Webhook deliveries retrieved successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
        'matchId?': type('string.uuid').and(/^[a-f0-9\-]{36}$/),
      }),
    )
    .output(WebhookDeliveryListResponseSchema),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId: oc
    .route({
      method: 'GET',
      path: '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries/{deliveryId}',
      tags: ['Webhooks'],
      summary: 'Get webhook subscription delivery',
      description:
        'Retrieve a single webhook delivery attempt for a subscription, including its\nevent ID, attempt number, and attempt details.\n',
      successDescription: 'Webhook delivery retrieved successfully.',
    })
    .input(
      type({
        subscriptionId: type('string.uuid').and(/^[a-f0-9\-]{36}$/),
        deliveryId: type('string'),
      }),
    )
    .output(WebhookDeliveryResponseSchema),
  postV2X402Verify: oc
    .route({
      method: 'POST',
      path: '/v2/x402/verify',
      tags: ['x402 Facilitator'],
      summary: 'Verify payment',
      description: 'Verify an x402 protocol payment with a specific scheme and network.',
      successDescription: 'Successfully verified payment on the x402 protocol.',
    })
    .input(
      type({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      type({
        isValid: type('boolean').describe('Indicates whether the payment is valid.'),
        'invalidReason?': X402VerifyInvalidReasonSchema,
        'invalidMessage?': type('string').describe('The message describing the invalid reason.'),
        payer: BlockchainAddressSchema.describe(
          'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
        ),
        'extra?': type('unknown').describe(
          'Optional scheme-specific verify metadata returned by the facilitator.',
        ),
      }),
    ),
  postV2X402Settle: oc
    .route({
      method: 'POST',
      path: '/v2/x402/settle',
      tags: ['x402 Facilitator'],
      summary: 'Settle payment',
      description: 'Settle an x402 protocol payment with a specific scheme and network.',
      successDescription: 'Successfully settled payment on the x402 protocol.',
    })
    .input(
      type({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      type({
        success: type('boolean').describe(
          'Indicates whether the payment settlement is successful.',
        ),
        'errorReason?': X402SettleErrorReasonSchema,
        'errorMessage?': type('string').describe('The message describing the error reason.'),
        payer: BlockchainAddressSchema.describe(
          'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
        ),
        transaction: type('string')
          .and(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
          .describe(
            'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
          ),
        network: type('string').describe('The network where the settlement occurred.'),
        'amount?': type('string').describe('The amount that was settled, in atomic units.'),
        'extra?': type('unknown').describe(
          'Optional scheme-specific success metadata returned by the facilitator.',
        ),
      }),
    ),
  getV2X402Supported: oc
    .route({
      method: 'GET',
      path: '/v2/x402/supported',
      tags: ['x402 Facilitator'],
      summary: 'Get supported payment schemes and networks',
      description:
        'Get the supported x402 protocol payment schemes and networks that the facilitator is able to verify and settle payments for.',
      successDescription: 'Successfully retrieved supported payment kinds for the x402 protocol.',
    })
    .output(
      type({
        kinds: type(X402SupportedPaymentKindSchema)
          .array()
          .describe('The list of supported payment kinds.'),
        extensions: type('string[]').describe('The list of supported x402 extensions.'),
        signers: type({ '[string]': 'string[]' }).describe(
          'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
        ),
      }),
    ),
  getV2X402DiscoveryResources: oc
    .route({
      method: 'GET',
      path: '/v2/x402/discovery/resources',
      tags: ['x402 Facilitator'],
      summary: 'List x402 resources',
      description:
        'Lists all active discovered x402 resources.\nThis endpoint returns resources that have been discovered and cached by the x402 facilitator, including their payment requirements and metadata.\nThe response is paginated, and by default, returns 100 items per page.',
      successDescription: 'Successfully retrieved discovery list.',
    })
    .input(
      type({
        'type?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(X402DiscoveryResourcesResponseSchema),
  getV2X402DiscoveryMerchant: oc
    .route({
      method: 'GET',
      path: '/v2/x402/discovery/merchant',
      tags: ['x402 Facilitator'],
      summary: 'List merchant discovery info',
      description:
        'Gets x402 merchant discovery information for a given merchant payment address.\nThis endpoint returns all active x402 resources associated with the specified `payTo` address, allowing clients to discover what payment-gated resources a merchant exposes and their corresponding payment requirements.\nIf no active resources are found for the `payTo` address, the endpoint returns an empty `resources` list.\nThe response is paginated, and by default, returns 20 items per page.',
      successDescription: 'Successfully retrieved merchant discovery info.',
    })
    .input(
      type({
        payTo: BlockchainAddressSchema,
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(X402DiscoveryMerchantResponseSchema),
  getV2X402DiscoverySearch: oc
    .route({
      method: 'GET',
      path: '/v2/x402/discovery/search',
      tags: ['x402 Facilitator'],
      summary: 'Search x402 resources',
      description:
        'Searches for active x402 resources using a text query and optional filters.\nSupports both text-based and vector-based search depending on availability. Results are sorted by relevance and quality score.\nLegacy network names (e.g., `base`, `base-sepolia`, `solana`) are automatically normalized to their CAIP-2 equivalents.\nThe response is limited to 20 items per request. If more results exist, `partialResults` will be `true`.',
      successDescription: 'Successfully retrieved matching x402 resources.',
    })
    .input(
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'),
        ),
        'network?': type('string'),
        'asset?': type('string'),
        'scheme?': type('string'),
        'payTo?': BlockchainAddressSchema,
        'urlSubstring?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxUsdPrice?': type('string'),
        'extensions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 5')),
        ),
        'bundleSlugs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                ),
            ).array(),
          ).and(type('unknown[] <= 5')),
        ),
        'curatedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
      }),
    )
    .output(X402SearchResourcesResponseSchema),
  postV2X402DiscoveryMcp: oc
    .route({
      method: 'POST',
      path: '/v2/x402/discovery/mcp',
      tags: ['x402 Facilitator'],
      summary: 'Handle MCP JSON-RPC request',
      description:
        'Handles JSON-RPC requests for the Model Context Protocol (MCP). Supports MCP methods for discovering x402 payment resources and tools.',
      successDescription: 'MCP response.',
    })
    .input(X402McpRequestSchema)
    .output(X402McpResponseSchema),
  getV2X402DiscoveryBundles: oc
    .route({
      method: 'GET',
      path: '/v2/x402/discovery/bundles',
      tags: ['x402 Facilitator'],
      summary: 'List x402 bundles',
      description:
        'Lists the available curated x402 workflow bundles. A bundle is an ordered, named grouping of curated x402 resources that together cover a common agent workflow.\nThe result set is small and server-controlled, so this endpoint is not paginated.',
      successDescription: 'Successfully retrieved the available curated bundles.',
    })
    .output(X402BundlesResponseSchema),
  getV2X402DiscoveryBundlesBundleSlug: oc
    .route({
      method: 'GET',
      path: '/v2/x402/discovery/bundles/{bundleSlug}',
      tags: ['x402 Facilitator'],
      summary: 'Get an x402 bundle',
      description:
        'Gets a single curated x402 workflow bundle by its bundle slug, including the bundle metadata and its ordered member resources joined to their full discovery metadata.',
      successDescription: 'Successfully retrieved the bundle and its member resources.',
    })
    .input(
      type({
        bundleSlug: type('string')
          .and(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(X402BundleResponseSchema),
  postV2X402Validate: oc
    .route({
      method: 'POST',
      path: '/v2/x402/validate',
      tags: ['x402 Facilitator'],
      summary: 'Validate x402 endpoint',
      description:
        "Validates an x402 endpoint's bazaar-discovery configuration by probing the seller's URL live.\nReturns a uniform array of preflight check results (reachable, returns402, hasBazaarExtension, parse) and a simulated facilitator accept/reject decision so sellers and agents can confirm their endpoint is ready to be discovered before going live.\nThis operation is read-only: it performs no payment and does not index the resource.",
      successDescription: 'Successfully validated the x402 endpoint.',
    })
    .input(X402ValidateRequestSchema)
    .output(X402ValidateResponseSchema),
  postV2OnrampVerifications: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/verifications',
      tags: ['Onramp'],
      summary: 'Initiate onramp verification',
      description:
        'Initiates OTP verification by sending a 6-digit code to the user via the specified channel (SMS or email). Returns a `verificationId` that must be passed to the Submit Onramp Verification endpoint along with the OTP code within 10 minutes.\n\n**Access to this API requires allowlisting.** During Onramp Headless API onboarding, contact the Onramp team to enable Onramp-managed verification for your application.',
      successStatus: 201,
      successDescription: 'Successfully initiated onramp verification.',
    })
    .input(InitiateOnrampVerificationRequestSchema)
    .output(OnrampVerificationInitiationSchema),
  postV2OnrampVerificationsVerificationIdSubmit: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/verifications/{verificationId}/submit',
      tags: ['Onramp'],
      summary: 'Submit onramp verification',
      description:
        "Submits the OTP code to complete verification. On success, marks the verification as verified and returns the same `verificationId`. The destination does not need to be re-sent. Onramp uses the value captured at initiation time.\n\nThe returned `verificationId` should be stored on the user's device and passed to the Create Onramp Order endpoint. It is valid for 60 days.\n\n**Access to this API requires allowlisting.** During Onramp Headless API onboarding, contact the Onramp team to enable Onramp-managed verification for your application.",
      successDescription: 'Successfully completed onramp verification.',
    })
    .input(
      type({
        verificationId: OnrampVerificationIdSchema,
        otpCode: type('string')
          .and(/^\d{6}$/)
          .describe('The 6-digit OTP code the user received.'),
      }),
    )
    .output(OnrampVerificationConfirmationSchema),
  postV2OnrampOrders: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/orders',
      tags: ['Onramp'],
      summary: 'Create an onramp order',
      description:
        "Create a new Onramp order or get a quote for an Onramp order. Either `paymentAmount` or `purchaseAmount` must be provided.\n\nThis API supports two modes:\n\n**Headless mode (standard)**: returns a seamless Apple Pay or Google Pay button that you integrate directly into your app. Your app collects and verifies the user's contact details before calling this endpoint — `phoneNumber`, `email`, `phoneNumberVerifiedAt`, and `agreementAcceptedAt` are required and enforced server-side.\n\n**Embedded mode**: returns a webview that collects and verifies the user's contact and identity information, then shows the payment screen. Omit both `phoneNumber` and `email` from the request to select this mode. Embedded mode requires account enablement; contact the Onramp team for access.\n\nRead more about the difference between the two modes in the [Headless Onramp overview](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview).\n\nThis API supports the `GUEST_CHECKOUT_APPLE_PAY` and `GUEST_CHECKOUT_GOOGLE_PAY` payment methods.\n\nFor detailed integration instructions and to get access to this API, refer to the  [Guest Checkout Onramp API docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview).",
      successStatus: 201,
      successDescription: 'Successfully created an onramp order.',
    })
    .input(
      type({
        'agreementAcceptedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
        ),
        destinationAddress: BlockchainAddressSchema.describe(
          'The address the purchased crypto will be sent to.',
        ),
        destinationNetwork: type('string').describe(
          "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
        ),
        'email?': type('string').describe(
          'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
        ),
        'isQuote?': type('boolean').describe(
          'If true, this API will return a quote without creating any transaction.',
        ),
        'partnerOrderRef?': type('string').describe('Optional partner order reference ID.'),
        partnerUserRef: type('string').describe(
          'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
        ),
        'paymentAmount?': type('string').describe(
          'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
        ),
        paymentCurrency: type('string').describe('The fiat currency to be converted to crypto.'),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        'phoneNumber?': type('string').describe(
          'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
        ),
        'phoneNumberVerifiedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
        ),
        'smsVerificationId?': OnrampVerificationIdSchema.describe(
          "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
        ),
        'emailVerificationId?': OnrampVerificationIdSchema.describe(
          "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
        ),
        'purchaseAmount?': type('string').describe(
          'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
        ),
        purchaseCurrency: type('string').describe(
          "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
        ),
        'clientIp?': type('string').describe(
          'The IP address of the end user requesting the onramp transaction.',
        ),
        'domain?': type('string').describe(
          'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
        ),
        'locale?': type('string')
          .and(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)
          .describe(
            "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
          ),
        'userAuthToken?': OnrampUserAuthTokenSchema.describe(
          'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
        ),
      }),
    )
    .output(
      type({
        order: OnrampOrderSchema,
        'paymentLink?': OnrampPaymentLinkSchema,
        'userAuthToken?': OnrampUserAuthTokenSchema.describe(
          'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
        ),
      }),
    ),
  getV2OnrampOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/onramp/orders/{orderId}',
      tags: ['Onramp'],
      summary: 'Get an onramp order by ID',
      description: 'Get an onramp order by ID.',
      successDescription: 'Successfully retrieved an onramp order.',
    })
    .input(type({ orderId: type('string').and(/^[a-f0-9\-]{36}$/) }))
    .output(type({ order: OnrampOrderSchema })),
  postV2OnrampSessions: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/sessions',
      tags: ['Onramp'],
      summary: 'Create an onramp session',
      description:
        'Returns a single-use URL for an Onramp session. This API provides flexible  functionality based on the parameters provided, supporting three cases:\n\n**Important**: The returned URL is single-use only. Once a user visits the URL,  no one else can access it.\n## Use Cases\n### 1. Basic Session (Minimum Parameters)\n**Required**: `destinationAddress`, `purchaseCurrency`, `destinationNetwork`\n\n**Returns**: Basic single-use onramp URL. The `quote` object will not be included in the response.\n### 2. One-Click Onramp URL\n**Required**: Basic parameters + (`paymentAmount` OR `purchaseAmount`), `paymentCurrency`\n\n**Returns**: One-click onramp URL for streamlined checkout. The `quote` object will not be included in the response.\n### 3. One-Click Onramp URL with Quote\n**Required**: One-Click Onramp parameters + `paymentMethod`, `country`, `subdivision`\n\n**Returns**: Complete pricing quote and one-click onramp URL. Both `session` and `quote` objects will be included in the response.\n\n**Note**: Only one of `paymentAmount` or `purchaseAmount` should be provided, not both. Providing both will result in an error. When `paymentAmount` is provided, the quote shows how much crypto the user will receive for the specified fiat amount (fee-inclusive). When `purchaseAmount` is provided, the quote shows how much fiat the user needs to pay for the specified crypto amount (fee-exclusive).',
      successStatus: 201,
      successDescription: 'Onramp session created successfully.',
    })
    .input(OnrampSessionRequestSchema)
    .output(type({ session: OnrampSessionSchema, 'quote?': OnrampQuoteSchema })),
  postV2OnrampMobileSessionsChallenges: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/mobile/sessions/challenges',
      tags: ['Onramp (App2App)'],
      summary: 'Create an onramp mobile challenge',
      description:
        'Issues a challenge for initiating an onramp flow from a partner mobile app. Authenticate this request from the partner backend with a CDP API key; do not embed the API key in the mobile client. The project is identified by the API key JWT.\n\nPass the challenge to the mobile app. The app signs it using platform attestation (iOS App Attest or Android Play Integrity) and submits it to the [Create Onramp Mobile Session](#operation/createOnrampMobileSession) endpoint without CDP API key authentication to obtain a ready-to-use onramp URL. The `redirectUrl` is required so the Coinbase app knows where to return the user after completing or dismissing the transaction.',
      successStatus: 201,
      successDescription: 'Onramp mobile challenge created successfully.',
    })
    .input(type(OnrampSessionRequestSchema).and(type({ redirectUrl: 'unknown' })))
    .output(OnrampMobileChallengeSchema),
  postV2OnrampMobileSessions: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/mobile/sessions',
      tags: ['Onramp (App2App)'],
      summary: 'Create an onramp mobile session',
      description:
        'Verifies the platform attestation for a challenge issued by [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge) and returns a ready-to-use onramp URL. The URL embeds the session token as a query parameter so the Coinbase app can populate the handoff screen immediately on launch.\n\nThis endpoint is idempotent on the challenge token: if the same challenge is submitted again (e.g. due to a lost response), the server returns the original session URL rather than an error.\n\nProvide exactly one platform payload: `ios` (App Attest assertion) or `android` (Play Integrity token).',
      successStatus: 201,
      successDescription: 'Onramp mobile session created successfully.',
    })
    .input(CreateOnrampMobileSessionRequestSchema)
    .output(type({ session: OnrampSessionSchema })),
  postV2OnrampMobileAttestationChallenges: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/mobile/attestation/challenges',
      tags: ['Onramp (App2App)'],
      summary: 'Create an onramp iOS attestation challenge',
      description:
        'Issues a one-time challenge for the iOS App Attest device-key **registration** step. Authenticate with a CDP API key. Call this from the partner backend and pass the challenge to the mobile app; do not embed the API key in the client. The project is identified by the API key JWT. The partner app then passes the challenge to `DCAppAttestService.attestKey(keyId, clientDataHash: SHA256(challenge))` and submits the resulting attestation to [Register Onramp iOS Attestation](#operation/registerOnrampIosAttestation).\n\nThis is distinct from [Create Onramp Mobile Challenge](#operation/createOnrampMobileChallenge), which issues the per-transaction session challenge. Registration is a one-time, per-device-install operation; iOS-only (Android validates Play Integrity inline per request and has no registration step).',
      successStatus: 201,
      successDescription: 'Attestation challenge created successfully.',
    })
    .output(IosAttestationChallengeSchema),
  postV2OnrampMobileAttestationRegistrations: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/mobile/attestation/registrations',
      tags: ['Onramp (App2App)'],
      summary: 'Register a device key for iOS App Attest',
      description:
        "Verifies an iOS App Attest attestation payload and registers the device's public key for future assertion validation. The server checks that the attestation is genuine and signed by Apple, that the bundle ID is in the partner's allowed mobile clients list, and that the challenge issued by [Create Onramp iOS Attestation Challenge](#operation/createOnrampIosAttestationChallenge) is fresh and unused.\n\nThis is a one-time, per-device-install operation; iOS-only (Android validates Play Integrity inline per request and has no registration step). For security, all client-side verification failures are returned as an opaque `400 invalid_request` — the response never reveals which specific check failed.\n\nThe Apple App Attest `keyId` is supplied only in the request body (`ios.keyId`). Do not put `keyId` in the URL — App Attest key IDs are standard base64 and frequently contain `/`, which breaks path routing at the edge.\n\nIdempotency is provided by `ios.keyId` itself: the server upserts the device public key on `(app, keyId)`, so repeating registration for the same key replaces the stored public key rather than creating a duplicate. This endpoint does not accept `X-Idempotency-Key` — `ios.keyId` is the natural idempotency key for the registration resource. The challenge remains single-use and is claimed on first receipt. The challenge identifies the project; the device does not supply a CDP project ID.",
      successDescription:
        'Attestation verified successfully. Device public key registered for assertion validation.',
    })
    .input(IosAttestationRegistrationRequestSchema)
    .output(IosAttestationRegistrationResponseSchema),
  postV2OnrampLimits: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/limits',
      tags: ['Onramp'],
      summary: 'Get onramp user limits',
      description:
        'Returns the transaction limits for an onramp user based on their payment method and user identifier. Use this API to show users their remaining purchase capacity before initiating an onramp transaction.\nCurrently supports `GUEST_CHECKOUT_APPLE_PAY` payment method with phone number identification. The phone number must have been previously verified via OTP.',
      successDescription: 'Successfully retrieved user limits.',
    })
    .input(
      type({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: type('string').describe(
          'The user identifier value. For `phone_number` type, this must be in E.164 format.',
        ),
        userIdType: OnrampUserIdTypeSchema,
      }),
    )
    .output(
      type({
        limits: type(OnrampUserLimitSchema)
          .array()
          .describe('The list of limits applicable to the user.'),
        'limitUpgradeOptions?': type(OnrampLimitUpgradeOptionSchema)
          .array()
          .describe(
            "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
          ),
      }),
    ),
  postV2OnrampLimitsUpgrade: oc
    .route({
      method: 'POST',
      path: '/v2/onramp/limits/upgrade',
      tags: ['Onramp'],
      summary: 'Request limit upgrade',
      description:
        'Requests a limit upgrade for an onramp user. Only phone number is currently supported as a userId.\n\nThe default API mode submits identity information directly and returns HTTP 202 when the request is accepted. Embedded mode (`interactionMode: embedded`) returns a Coinbase-hosted `upgradeUrl` where the user enters identity information.\n\nThe verification process is asynchronous. After calling this endpoint, use the [Get Onramp User Limits](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/get-onramp-user-limits) endpoint to check the status in the `limitUpgradeOptions` array.\n\n**Prerequisites:**\n- The phone number must have been previously verified by your app via OTP. - Upgrades may not be available until a certain number of successful transactions by the user.\n\n**Supported fields:**\n- `ssnLast4`: Last 4 digits of the Social Security Number (no dashes or spaces).\n- `dateOfBirth`: Date of birth (day, month, year as zero-padded strings).',
      successDescription: 'Embedded limit upgrade URL created.',
    })
    .input(OnrampLimitUpgradeRequestSchema)
    .output(OnrampLimitUpgradeEmbeddedResponseSchema),
  getV2PaymentMethods: oc
    .route({
      method: 'GET',
      path: '/v2/payment-methods',
      tags: ['Payment Methods'],
      summary: 'List payment methods',
      description:
        'List payment methods linked to your entity. Payment methods represent external financial instruments that can be used as a target for transfers. The list will not include disabled or deleted payment methods.\n\n**Currently Supported Types:**\n- `fedwire`: Domestic USD wire transfers\n- `swift`: International wire transfers\n- `sepa`: SEPA EUR transfers\n\n**Note:** Payment methods are created and verified through your linked CDP entity. Currently, fetching payment methods is only supported for Prime investment vehicles linked to CDP.',
      successDescription: 'Successfully listed payment methods.',
    })
    .input(
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(
      type(
        type({
          paymentMethods: type(PaymentMethodsPaymentMethodSchema)
            .array()
            .describe('The list of payment methods.'),
        }),
      ).and(ListResponseSchema),
    ),
  getV2PaymentMethodsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-methods/{paymentMethodId}',
      tags: ['Payment Methods'],
      summary: 'Get payment method',
      description:
        'Get details of a specific payment method by its ID. Returns 404 if the payment method is not found or not owned by the requesting entity.',
      successDescription: 'Successfully retrieved payment method.',
    })
    .input(type({ paymentMethodId: PaymentMethodIdSchema }))
    .output(PaymentMethodsPaymentMethodSchema),
  postOnchainActivityDetected: oc
    .route({
      method: 'POST',
      path: '/onchainActivityDetected',
      tags: ['Onchain Data'],
      summary: 'Onchain activity detected',
      description:
        'Triggered when onchain activity matching your subscription filters is detected. Your API will receive a POST request at the webhook URL you configured. Use `labels` on your webhook subscription to filter which onchain events are delivered (see the Create Webhook Subscription endpoint for allowed labels).',
      successDescription:
        'Webhook received and processed successfully. Return a 200 status code to acknowledge receipt. If your endpoint does not return a 2xx status code, the webhook will be retried with exponential backoff.',
    })
    .input(OnchainActivityDetectedEventSchema),
  postWalletActivityDetected: oc
    .route({
      method: 'POST',
      path: '/walletActivityDetected',
      tags: ['Onchain Data'],
      summary: 'Wallet activity detected',
      description:
        'Triggered when the `wallet.activity.detected` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletActivityDetectedEventSchema),
  postWalletActivityMulti: oc
    .route({
      method: 'POST',
      path: '/walletActivityMulti',
      tags: ['Onchain Data'],
      summary: 'Wallet activity multi',
      description:
        'Triggered when the `wallet.activity.multi` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletActivityMultiEventSchema),
  postWalletTransactionCreated: oc
    .route({
      method: 'POST',
      path: '/walletTransactionCreated',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction created',
      description:
        'Triggered when the `wallet.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionCreatedEventSchema),
  postWalletTransactionSigned: oc
    .route({
      method: 'POST',
      path: '/walletTransactionSigned',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction signed',
      description:
        'Triggered when the `wallet.transaction.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionSignedEventSchema),
  postWalletTransactionBroadcast: oc
    .route({
      method: 'POST',
      path: '/walletTransactionBroadcast',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction broadcast',
      description:
        'Triggered when the `wallet.transaction.broadcast` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionBroadcastEventSchema),
  postWalletTransactionReplaced: oc
    .route({
      method: 'POST',
      path: '/walletTransactionReplaced',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction replaced',
      description:
        'Triggered when the `wallet.transaction.replaced` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionReplacedEventSchema),
  postWalletTransactionPending: oc
    .route({
      method: 'POST',
      path: '/walletTransactionPending',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction pending',
      description:
        'Triggered when the `wallet.transaction.pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionPendingEventSchema),
  postWalletTransactionConfirmed: oc
    .route({
      method: 'POST',
      path: '/walletTransactionConfirmed',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction confirmed',
      description:
        'Triggered when the `wallet.transaction.confirmed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionConfirmedEventSchema),
  postWalletTransactionFailed: oc
    .route({
      method: 'POST',
      path: '/walletTransactionFailed',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet transaction failed',
      description:
        'Triggered when the `wallet.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTransactionFailedEventSchema),
  postWalletDelegationCreated: oc
    .route({
      method: 'POST',
      path: '/walletDelegationCreated',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet delegation created',
      description:
        'Triggered when the `wallet.delegation.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletDelegationCreatedEventSchema),
  postWalletDelegationRevoked: oc
    .route({
      method: 'POST',
      path: '/walletDelegationRevoked',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet delegation revoked',
      description:
        'Triggered when the `wallet.delegation.revoked` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletDelegationRevokedEventSchema),
  postWalletTypedDataSigned: oc
    .route({
      method: 'POST',
      path: '/walletTypedDataSigned',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet typed data signed',
      description:
        'Triggered when the `wallet.typed_data.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletTypedDataSignedEventSchema),
  postWalletMessageSigned: oc
    .route({
      method: 'POST',
      path: '/walletMessageSigned',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet message signed',
      description:
        'Triggered when the `wallet.message.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletMessageSignedEventSchema),
  postWalletHashSigned: oc
    .route({
      method: 'POST',
      path: '/walletHashSigned',
      tags: ['Wallet Webhooks'],
      summary: 'Wallet hash signed',
      description:
        'Triggered when the `wallet.hash.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(WalletHashSignedEventSchema),
  postPaymentsTransfersQuoted: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersQuoted',
      tags: ['Transfers'],
      summary: 'Payments transfers quoted',
      description:
        'Triggered when the `payments.transfers.quoted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersQuotedEventSchema),
  postPaymentsTransfersProcessing: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersProcessing',
      tags: ['Transfers'],
      summary: 'Payments transfers processing',
      description:
        'Triggered when the `payments.transfers.processing` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersProcessingEventSchema),
  postPaymentsTransfersCompleted: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersCompleted',
      tags: ['Transfers'],
      summary: 'Payments transfers completed',
      description:
        'Triggered when the `payments.transfers.completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersCompletedEventSchema),
  postPaymentsTransfersFailed: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersFailed',
      tags: ['Transfers'],
      summary: 'Payments transfers failed',
      description:
        'Triggered when the `payments.transfers.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersFailedEventSchema),
  postPaymentsTransfersExpired: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersExpired',
      tags: ['Transfers'],
      summary: 'Payments transfers expired',
      description:
        'Triggered when the `payments.transfers.expired` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersExpiredEventSchema),
  postPaymentsTransfersTravelRuleIncomplete: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersTravelRuleIncomplete',
      tags: ['Transfers'],
      summary: 'Payments transfers travel rule incomplete',
      description:
        'Triggered when the `payments.transfers.travel_rule_incomplete` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersTravelRuleIncompleteEventSchema),
  postPaymentsTransfersTravelRuleCompleted: oc
    .route({
      method: 'POST',
      path: '/paymentsTransfersTravelRuleCompleted',
      tags: ['Transfers'],
      summary: 'Payments transfers travel rule completed',
      description:
        'Triggered when the `payments.transfers.travel_rule_completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsTransfersTravelRuleCompletedEventSchema),
  postPaymentsDepositDestinationsInitiated: oc
    .route({
      method: 'POST',
      path: '/paymentsDepositDestinationsInitiated',
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination initiated',
      description:
        'Emitted when a user requests a deposit destination and CDP initiates its creation with the crypto network or banking partner. The destination is not ready to receive funds until it is activated.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsDepositDestinationsInitiatedEventSchema),
  postPaymentsDepositDestinationsActivated: oc
    .route({
      method: 'POST',
      path: '/paymentsDepositDestinationsActivated',
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination activated',
      description:
        'Emitted when the deposit destination is active and ready to use. Funds can be sent to this destination after this event.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsDepositDestinationsActivatedEventSchema),
  postPaymentsDepositDestinationsDeactivated: oc
    .route({
      method: 'POST',
      path: '/paymentsDepositDestinationsDeactivated',
      tags: ['Deposit Destinations'],
      summary: 'Deposit destination deactivated',
      description:
        'Emitted when a deposit destination is no longer viable for use. Do not send funds to it after this event.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(PaymentsDepositDestinationsDeactivatedEventSchema),
  postOnrampTransactionCreated: oc
    .route({
      method: 'POST',
      path: '/onrampTransactionCreated',
      tags: ['Onramp'],
      summary: 'Onramp transaction created',
      description:
        'Triggered when the `onramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OnrampTransactionCreatedEventSchema),
  postOnrampTransactionUpdated: oc
    .route({
      method: 'POST',
      path: '/onrampTransactionUpdated',
      tags: ['Onramp'],
      summary: 'Onramp transaction updated',
      description:
        'Triggered when the `onramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OnrampTransactionUpdatedEventSchema),
  postOnrampTransactionSuccess: oc
    .route({
      method: 'POST',
      path: '/onrampTransactionSuccess',
      tags: ['Onramp'],
      summary: 'Onramp transaction succeeded',
      description:
        'Triggered when the `onramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OnrampTransactionSuccessEventSchema),
  postOnrampTransactionFailed: oc
    .route({
      method: 'POST',
      path: '/onrampTransactionFailed',
      tags: ['Onramp'],
      summary: 'Onramp transaction failed',
      description:
        'Triggered when the `onramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OnrampTransactionFailedEventSchema),
  postOfframpTransactionCreated: oc
    .route({
      method: 'POST',
      path: '/offrampTransactionCreated',
      tags: ['Onramp'],
      summary: 'Offramp transaction created',
      description:
        'Triggered when the `offramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OfframpTransactionCreatedEventSchema),
  postOfframpTransactionUpdated: oc
    .route({
      method: 'POST',
      path: '/offrampTransactionUpdated',
      tags: ['Onramp'],
      summary: 'Offramp transaction updated',
      description:
        'Triggered when the `offramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OfframpTransactionUpdatedEventSchema),
  postOfframpTransactionSuccess: oc
    .route({
      method: 'POST',
      path: '/offrampTransactionSuccess',
      tags: ['Onramp'],
      summary: 'Offramp transaction succeeded',
      description:
        'Triggered when the `offramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OfframpTransactionSuccessEventSchema),
  postOfframpTransactionFailed: oc
    .route({
      method: 'POST',
      path: '/offrampTransactionFailed',
      tags: ['Onramp'],
      summary: 'Offramp transaction failed',
      description:
        'Triggered when the `offramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(OfframpTransactionFailedEventSchema),
  postAcceptancePaymentSessionCreated: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionCreated',
      tags: ['Payment Sessions'],
      summary: 'Payment session created',
      description:
        'Triggered when the `acceptance.payment_session.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionCreatedEventSchema),
  postAcceptancePaymentSessionCanceled: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionCanceled',
      tags: ['Payment Sessions'],
      summary: 'Payment session canceled',
      description:
        'Triggered when the `acceptance.payment_session.canceled` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionCanceledEventSchema),
  postAcceptancePaymentSessionAuthorizationPending: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionAuthorizationPending',
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization pending',
      description:
        'Triggered when the `acceptance.payment_session.authorization_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionAuthorizationPendingEventSchema),
  postAcceptancePaymentSessionAuthorizationSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionAuthorizationSucceeded',
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization succeeded',
      description:
        'Triggered when the `acceptance.payment_session.authorization_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionAuthorizationSucceededEventSchema),
  postAcceptancePaymentSessionAuthorizationFailed: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionAuthorizationFailed',
      tags: ['Payment Sessions'],
      summary: 'Payment session authorization failed',
      description:
        'Triggered when the `acceptance.payment_session.authorization_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionAuthorizationFailedEventSchema),
  postAcceptancePaymentSessionCapturePending: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionCapturePending',
      tags: ['Payment Sessions'],
      summary: 'Payment session capture pending',
      description:
        'Triggered when the `acceptance.payment_session.capture_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionCapturePendingEventSchema),
  postAcceptancePaymentSessionCaptureSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionCaptureSucceeded',
      tags: ['Payment Sessions'],
      summary: 'Payment session capture succeeded',
      description:
        'Triggered when the `acceptance.payment_session.capture_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionCaptureSucceededEventSchema),
  postAcceptancePaymentSessionCaptureFailed: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionCaptureFailed',
      tags: ['Payment Sessions'],
      summary: 'Payment session capture failed',
      description:
        'Triggered when the `acceptance.payment_session.capture_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionCaptureFailedEventSchema),
  postAcceptancePaymentSessionRefundPending: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionRefundPending',
      tags: ['Payment Sessions'],
      summary: 'Payment session refund pending',
      description:
        'Triggered when the `acceptance.payment_session.refund_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionRefundPendingEventSchema),
  postAcceptancePaymentSessionRefundSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionRefundSucceeded',
      tags: ['Payment Sessions'],
      summary: 'Payment session refund succeeded',
      description:
        'Triggered when the `acceptance.payment_session.refund_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionRefundSucceededEventSchema),
  postAcceptancePaymentSessionRefundFailed: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionRefundFailed',
      tags: ['Payment Sessions'],
      summary: 'Payment session refund failed',
      description:
        'Triggered when the `acceptance.payment_session.refund_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionRefundFailedEventSchema),
  postAcceptancePaymentSessionVoidPending: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionVoidPending',
      tags: ['Payment Sessions'],
      summary: 'Payment session void pending',
      description:
        'Triggered when the `acceptance.payment_session.void_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionVoidPendingEventSchema),
  postAcceptancePaymentSessionVoidSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionVoidSucceeded',
      tags: ['Payment Sessions'],
      summary: 'Payment session void succeeded',
      description:
        'Triggered when the `acceptance.payment_session.void_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionVoidSucceededEventSchema),
  postAcceptancePaymentSessionVoidFailed: oc
    .route({
      method: 'POST',
      path: '/acceptancePaymentSessionVoidFailed',
      tags: ['Payment Sessions'],
      summary: 'Payment session void failed',
      description:
        'Triggered when the `acceptance.payment_session.void_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptancePaymentSessionVoidFailedEventSchema),
  postAcceptanceMandateCreated: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateCreated',
      tags: ['Mandates'],
      summary: 'Mandate created',
      description:
        'Triggered when a mandate is created and enters `created` status. It is not yet usable; the customer must complete approval before it can be debited.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateCreatedEventSchema),
  postAcceptanceMandateCanceled: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateCanceled',
      tags: ['Mandates'],
      summary: 'Mandate canceled',
      description:
        "Triggered when the merchant cancels a mandate. The mandate's `status` becomes `canceled` and `canceledAt` is set. The on-chain spending allowance is unaffected; it is removed only when a wallet revocation sets `mandate.revokedAt`.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateCanceledEventSchema),
  postAcceptanceMandateApprovalInitiated: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateApprovalInitiated',
      tags: ['Mandates'],
      summary: 'Mandate approval initiated',
      description:
        "Triggered when a customer submits a mandate approval. The mandate's `status` is `approval_pending` and it is not yet usable. No action is required while the approval is processing; wait for the `approval_succeeded` or `approval_failed` event.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateApprovalInitiatedEventSchema),
  postAcceptanceMandateApprovalSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateApprovalSucceeded',
      tags: ['Mandates'],
      summary: 'Mandate approval succeeded',
      description:
        "Triggered when a mandate approval succeeds. The mandate's `status` becomes `approval_succeeded`, its `source` is set, and it is now usable.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateApprovalSucceededEventSchema),
  postAcceptanceMandateApprovalFailed: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateApprovalFailed',
      tags: ['Mandates'],
      summary: 'Mandate approval failed',
      description:
        "Triggered when a mandate approval fails. The mandate's `status` becomes `approval_failed` and it is not usable. Inspect `data.approval.error` and retry by submitting a new approval.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateApprovalFailedEventSchema),
  postAcceptanceMandateRevocationInitiated: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateRevocationInitiated',
      tags: ['Mandates'],
      summary: 'Mandate revocation initiated',
      description:
        'Triggered when a wallet revocation is submitted. `mandate.status` becomes `revocation_pending`. This happens regardless of whether the mandate was previously canceled. New authorizations are blocked while in `revocation_pending`. Wait for `revocation_succeeded` or `revocation_failed` before acting.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateRevocationInitiatedEventSchema),
  postAcceptanceMandateRevocationSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateRevocationSucceeded',
      tags: ['Mandates'],
      summary: 'Mandate revocation succeeded',
      description:
        'Triggered when a wallet revocation completes. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal: the allowance is gone and the mandate can no longer be authorized against. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateRevocationSucceededEventSchema),
  postAcceptanceMandateRevocationFailed: oc
    .route({
      method: 'POST',
      path: '/acceptanceMandateRevocationFailed',
      tags: ['Mandates'],
      summary: 'Mandate revocation failed',
      description:
        'Triggered when a wallet revocation fails. `mandate.status` becomes `revocation_failed`. The spending allowance was not removed, so the mandate remains usable if it was usable before the attempt (`revokedAt` stays unset). Inspect `revocation.error` for the reason, then retry with a new wallet revocation.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceMandateRevocationFailedEventSchema),
  postAcceptanceDisbursementPending: oc
    .route({
      method: 'POST',
      path: '/acceptanceDisbursementPending',
      tags: ['Disbursements'],
      summary: 'Disbursement pending',
      description:
        'Sends an `acceptance.disbursement.pending` event to your configured webhook URL when a disbursement is created with `pending` status.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceDisbursementPendingEventSchema),
  postAcceptanceDisbursementSucceeded: oc
    .route({
      method: 'POST',
      path: '/acceptanceDisbursementSucceeded',
      tags: ['Disbursements'],
      summary: 'Disbursement succeeded',
      description:
        'Sends an `acceptance.disbursement.succeeded` event to your configured webhook URL when a disbursement succeeds.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceDisbursementSucceededEventSchema),
  postAcceptanceDisbursementFailed: oc
    .route({
      method: 'POST',
      path: '/acceptanceDisbursementFailed',
      tags: ['Disbursements'],
      summary: 'Disbursement failed',
      description:
        'Sends an `acceptance.disbursement.failed` event to your configured webhook URL when a disbursement fails.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceDisbursementFailedEventSchema),
  postAcceptanceTopUpLinkCreated: oc
    .route({
      method: 'POST',
      path: '/acceptanceTopUpLinkCreated',
      tags: ['Top-Up Links'],
      summary: 'Top-Up Link created',
      description:
        "Triggered when the `acceptance.top_up_link.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. `data.topUpLink` carries the complete immutable Top-Up Link resource as created. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceTopUpLinkCreatedEventSchema),
  postAcceptanceTopUpLinkFundsAdded: oc
    .route({
      method: 'POST',
      path: '/acceptanceTopUpLinkFundsAdded',
      tags: ['Top-Up Links'],
      summary: 'Top-Up Link funds added',
      description:
        "Triggered when the `acceptance.top_up_link.funds_added` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. The event reports the purchase that spent the link. Because a link funds a single purchase, it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(AcceptanceTopUpLinkFundsAddedEventSchema),
  postHealthStatusUpdated: oc
    .route({
      method: 'POST',
      path: '/healthStatusUpdated',
      tags: ['Health'],
      summary: 'Service health updated',
      description:
        'Fires whenever the operational status of a CDP service or operation changes — an outage begins, its severity changes, or it recovers to `operational`. Subscribe to react to CDP disruptions in real time.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(HealthStatusUpdatedEventSchema),
  postHealthMaintenanceScheduled: oc
    .route({
      method: 'POST',
      path: '/healthMaintenanceScheduled',
      tags: ['Health'],
      summary: 'Maintenance scheduled',
      description:
        'Fires when a maintenance window is scheduled for a CDP service or operation, ahead of it starting. Subscribe for advance notice to plan around planned downtime.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(HealthMaintenanceScheduledEventSchema),
  postHealthMaintenanceStarted: oc
    .route({
      method: 'POST',
      path: '/healthMaintenanceStarted',
      tags: ['Health'],
      summary: 'Maintenance started',
      description:
        "Fires when a previously scheduled maintenance window begins; the affected service's or operation's effective status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority. Subscribe to react in real time when a dependency enters maintenance.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(HealthMaintenanceStartedEventSchema),
  postHealthMaintenanceCompleted: oc
    .route({
      method: 'POST',
      path: '/healthMaintenanceCompleted',
      tags: ['Health'],
      summary: 'Maintenance completed',
      description:
        "Fires when a maintenance window ends normally; the affected service's or operation's effective status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(HealthMaintenanceCompletedEventSchema),
  postHealthMaintenanceCanceled: oc
    .route({
      method: 'POST',
      path: '/healthMaintenanceCanceled',
      tags: ['Health'],
      summary: 'Maintenance canceled',
      description:
        'Fires when a previously scheduled maintenance window is canceled before it starts.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(HealthMaintenanceCanceledEventSchema),
  postCustomersCapabilityChanged: oc
    .route({
      method: 'POST',
      path: '/customersCapabilityChanged',
      tags: ['Customers'],
      summary: 'Customers capability changed',
      description:
        'Triggered when the `customers.capability.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(CustomersCapabilityChangedEventSchema),
  postCustomersCustomerDeleted: oc
    .route({
      method: 'POST',
      path: '/customersCustomerDeleted',
      tags: ['Customers'],
      summary: 'Customer deleted',
      description:
        'Triggered when the `customers.customer.deleted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(CustomersCustomerDeletedEventSchema),
  postCustomersRequirementChanged: oc
    .route({
      method: 'POST',
      path: '/customersRequirementChanged',
      tags: ['Customers'],
      summary: 'Customers requirement changed',
      description:
        'Triggered when the `customers.requirement.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      successDescription: 'Webhook received and processed successfully.',
    })
    .input(CustomersRequirementChangedEventSchema),
}
