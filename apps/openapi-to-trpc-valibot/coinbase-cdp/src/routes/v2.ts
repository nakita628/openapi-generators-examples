import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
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
  DepositDestinationIdSchema,
  DepositDestinationSchema,
  DepositDestinationStatusSchema,
  DepositDestinationTypeSchema,
  DepositToVaultWithEvmAccountRequestSchema,
  DepositToVaultWithEvmSmartAccountRequestSchema,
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
  EoaVaultDepositRequestSchema,
  EoaVaultDepositResponseSchema,
  EoaVaultRedeemFeesRequestSchema,
  EoaVaultRedeemFeesResponseSchema,
  EoaVaultWithdrawRequestSchema,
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
  SimulatePoliciesRequestSchema,
  SlippageBpsSchema,
  SmartAccountVaultDepositRequestSchema,
  SmartAccountVaultDepositResponseSchema,
  SmartAccountVaultRedeemFeesRequestSchema,
  SmartAccountVaultRedeemFeesResponseSchema,
  SmartAccountVaultWithdrawRequestSchema,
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
  UpdateCustomerRequestSchema,
  UrlSchema,
  VaultIdSchema,
  VaultSchema,
  VoidIdSchema,
  VoidSchema,
  WalletAuthorizationOptionsResponseSchema,
  WalletMandateApprovalOptionsResponseSchema,
  WalletMandateRevocationOptionsResponseSchema,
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
  WithdrawFromVaultWithEvmAccountRequestSchema,
  WithdrawFromVaultWithEvmSmartAccountRequestSchema,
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Accounts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
        owner: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                ),
              ),
              v.description(
                'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
              ),
            ),
          ),
        ),
        type: v.optional(AccountTypeSchema),
      }),
    )
    .output(
      v.intersect([
        v.object({
          accounts: v.pipe(v.array(AccountSchema), v.description('The list of accounts.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Accounts: t.procedure
    .input(CreateAccountRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountId: t.procedure
    .input(v.object({ accountId: AccountIdSchema }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdPolicy: t.procedure
    .input(v.object({ accountId: AccountIdSchema }))
    .output(AppliedAccountPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsAccountIdPolicy: t.procedure
    .input(v.object({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema }))
    .output(AccountPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AccountsAccountIdPolicy: t.procedure
    .input(v.object({ accountId: AccountIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalances: t.procedure
    .input(
      v.object({
        accountId: AccountIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(v.intersect([BalancesSchema, ListResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalancesAsset: t.procedure
    .input(v.object({ accountId: AccountIdSchema, asset: AssetSchema }))
    .output(BalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          customers: v.pipe(v.array(CustomerSchema), v.description('The list of customers.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(CreateCustomerRequestSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersRequirements: t.procedure
    .input(
      v.object({
        customerType: CustomerTypeSchema,
        capabilities: v.pipe(v.array(CapabilityNameSchema), v.minLength(1)),
        countryCode: v.optional(CountryCodeSchema),
        citizenship: v.optional(CountryCodeSchema),
      }),
    )
    .output(RequirementsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(v.object({ customerId: CustomerIdSchema }))
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(v.object({ customerId: CustomerIdSchema, body: UpdateCustomerRequestSchema }))
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(v.object({ customerId: CustomerIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinations: t.procedure
    .input(
      v.object({
        accountId: v.optional(AccountIdSchema),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
            ),
          ),
        ),
        type: v.optional(DepositDestinationTypeSchema),
        network: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
            ),
          ),
        ),
        status: v.optional(DepositDestinationStatusSchema),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          depositDestinations: v.pipe(
            v.array(DepositDestinationSchema),
            v.description('The list of deposit destinations.'),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DepositDestinations: t.procedure
    .input(CreateDepositDestinationRequestSchema)
    .output(DepositDestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinationsDepositDestinationId: t.procedure
    .input(v.object({ depositDestinationId: DepositDestinationIdSchema }))
    .output(DepositDestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Transfers: t.procedure
    .input(
      v.object({
        status: v.optional(TransferStatusSchema),
        accountId: v.optional(AccountIdSchema),
        sourceAccountId: v.optional(AccountIdSchema),
        targetAccountId: v.optional(AccountIdSchema),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sourceAsset: v.optional(v.string()),
        targetAsset: v.optional(v.string()),
        sourceAddress: v.optional(BlockchainAddressSchema),
        targetAddress: v.optional(BlockchainAddressSchema),
        targetEmail: v.optional(EmailSchema),
        transferId: v.optional(v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/))),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          transfers: v.pipe(v.array(TransferSchema), v.description('The list of transfers.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Transfers: t.procedure
    .input(TransferRequestSchema)
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TransfersTransferId: t.procedure
    .input(
      v.object({
        transferId: v.pipe(
          v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)),
          v.metadata({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
        ),
      }),
    )
    .output(TransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdExecute: t.procedure
    .input(v.object({ transferId: v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)) }))
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdTravelRule: t.procedure
    .input(
      v.object({
        transferId: v.pipe(
          v.pipe(v.string(), v.regex(/^transfer_[a-f0-9\-]{36}$/)),
          v.metadata({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
        ),
        isSelf: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the user attests that the originating wallet belongs to them.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        isIntermediary: v.optional(IsIntermediarySchema),
        attestVerifiedWalletOwnership: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        originator: v.optional(
          v.pipe(
            DepositTravelRuleOriginatorSchema,
            v.description('Originator information for the travel rule submission.'),
          ),
        ),
        beneficiary: v.optional(
          v.pipe(
            DepositTravelRuleBeneficiarySchema,
            v.description('Beneficiary information for the travel rule submission.'),
          ),
        ),
      }),
    )
    .output(DepositTravelRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessions: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            paymentSessions: v.pipe(
              v.array(PaymentSessionSchema),
              v.description('The list of payment sessions.'),
            ),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              paymentSessions: [
                {
                  paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  status: 'capture_succeeded',
                  amount: '1.00',
                  asset: 'usdc',
                  target: {
                    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                    network: 'base',
                  },
                  source: {
                    address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    network: 'base',
                    asset: 'usdc',
                  },
                  autoCapture: false,
                  expiries: {
                    authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                    captureExpiresAt: '2026-01-15T23:59:59.000Z',
                    refundExpiresAt: '2026-02-15T23:59:59.000Z',
                  },
                  balances: {
                    capturable: '0',
                    captured: '1.00',
                    refundable: '1.00',
                    refunded: '0',
                  },
                  authorizations: [
                    {
                      authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                      paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                      status: 'succeeded',
                      amount: '1.00',
                      source: {
                        address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                        network: 'base',
                        asset: 'usdc',
                      },
                      onchainTransactions: [
                        {
                          transactionHash:
                            '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                          network: 'base',
                        },
                      ],
                      createdAt: '2025-06-15T12:01:00.000Z',
                      updatedAt: '2025-06-15T12:02:00.000Z',
                    },
                  ],
                  captures: [
                    {
                      captureId: 'capture_93d980d2-95f2-55fe-b9d3-2bd340cf10be',
                      paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                      status: 'succeeded',
                      amount: '1.00',
                      finalCapture: true,
                      onchainTransactions: [
                        {
                          transactionHash:
                            '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                          network: 'base',
                        },
                      ],
                      createdAt: '2025-06-15T12:03:00.000Z',
                      updatedAt: '2025-06-15T12:04:00.000Z',
                    },
                  ],
                  url: 'https://payments.coinbase.com/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  x402Url:
                    'https://api.cdp.coinbase.com/platform/v2/payment-sessions/paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/authorizations/x402',
                  redirect: {
                    failureUrl: 'https://merchant.example.com/payment/failed',
                    successUrl: 'https://merchant.example.com/payment/success',
                  },
                  externalReferenceId: 'merchant-order-abc123',
                  metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                  createdAt: '2025-06-15T12:00:00.000Z',
                  updatedAt: '2025-06-15T12:04:00.000Z',
                },
                {
                  paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                  entityId: 'entity_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  status: 'capture_succeeded',
                  amount: '1.00',
                  asset: 'usdc',
                  target: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    asset: 'usd',
                  },
                  source: { coinbaseUserId: 'coinbase_user_abc123' },
                  autoCapture: true,
                  expiries: {
                    authorizationExpiresAt: '2025-12-31T23:59:59.000Z',
                    captureExpiresAt: '2026-01-15T23:59:59.000Z',
                    refundExpiresAt: '2026-02-15T23:59:59.000Z',
                  },
                  balances: {
                    capturable: '0',
                    captured: '1.00',
                    refundable: '1.00',
                    refunded: '0',
                  },
                  authorizations: [
                    {
                      authorizationId: 'authorization_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                      paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                      status: 'succeeded',
                      amount: '1.00',
                      source: { coinbaseUserId: 'coinbase_user_abc123' },
                      createdAt: '2025-06-15T13:01:00.000Z',
                      updatedAt: '2025-06-15T13:02:00.000Z',
                    },
                  ],
                  captures: [
                    {
                      captureId: 'capture_b5fbb2f4-d7a5-88af-e2f6-5ef673ef43ef',
                      paymentSessionId: 'paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                      status: 'succeeded',
                      amount: '1.00',
                      finalCapture: true,
                      createdAt: '2025-06-15T13:03:00.000Z',
                      updatedAt: '2025-06-15T13:04:00.000Z',
                    },
                  ],
                  url: 'https://payments.coinbase.com/payment-sessions/paymentSession_a4eaa1f3-c6a4-77f9-d1f5-4df562df32df',
                  redirect: {
                    failureUrl: 'https://merchant.example.com/payment/failed',
                    successUrl: 'https://merchant.example.com/payment/success',
                  },
                  externalReferenceId: 'merchant-order-def456',
                  metadata: { customer_id: 'cust_67890', order_reference: 'order-13579' },
                  createdAt: '2025-06-15T13:00:00.000Z',
                  updatedAt: '2025-06-15T13:04:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessions: t.procedure
    .input(CreatePaymentSessionRequestSchema)
    .output(PaymentSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionId: t.procedure
    .input(v.object({ paymentSessionId: PaymentSessionIdSchema }))
    .output(PaymentSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCancel: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        cancellationReason: v.optional(
          v.pipe(
            v.string(),
            v.description('The reason for cancelling the payment session.'),
            v.metadata({ examples: ['Customer requested cancellation.'] }),
          ),
        ),
      }),
    )
    .output(PaymentSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        addresses: v.pipe(
          v.array(BlockchainAddressSchema),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
        network: v.optional(PaymentSourceNetworkSchema),
        asset: v.optional(AssetSchema),
      }),
    )
    .output(WalletAuthorizationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        optionId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
          ),
          v.metadata({ examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
        ),
        signedPayloads: v.pipe(
          v.array(OnchainSignedPayloadSchema),
          v.description(
            'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
          ),
          v.metadata({
            examples: [
              [
                {
                  payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
        ),
        metadata: v.optional(MetadataSchema),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-authorization-abc123'] }),
          ),
        ),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402: t.procedure
    .input(v.object({ paymentSessionId: PaymentSessionIdSchema }))
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        metadata: v.optional(MetadataSchema),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-authorization-abc123'] }),
          ),
        ),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        mandateId: v.pipe(
          MandateIdSchema,
          v.description(
            'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
          ),
          v.metadata({ examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'] }),
        ),
        metadata: v.optional(MetadataSchema),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-authorization-abc123'] }),
          ),
        ),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizations: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            authorizations: v.pipe(
              v.array(AuthorizationSchema),
              v.description('The list of authorizations.'),
            ),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              authorizations: [
                {
                  authorizationId: 'authorization_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  status: 'succeeded',
                  amount: '1.00',
                  source: {
                    address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    network: 'base',
                    asset: 'usdc',
                  },
                  metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                      network: 'base',
                    },
                  ],
                  createdAt: '2025-06-15T12:00:00.000Z',
                  updatedAt: '2025-06-15T12:01:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        authorizationId: AuthorizationIdSchema,
      }),
    )
    .output(AuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            captures: v.pipe(v.array(CaptureSchema), v.description('The list of captures.')),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              captures: [
                {
                  captureId: 'capture_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  status: 'succeeded',
                  amount: '1.00',
                  finalCapture: true,
                  metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xdef456abc789012345678901234567890abcdef1234567890abcdef12345678',
                      network: 'base',
                    },
                  ],
                  createdAt: '2025-06-15T12:20:00.000Z',
                  updatedAt: '2025-06-15T12:21:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        amount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
            ),
            v.metadata({ examples: ['1.00'] }),
          ),
        ),
        finalCapture: v.pipe(
          v.boolean(),
          v.description(
            'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
          ),
          v.metadata({ examples: [true] }),
        ),
        metadata: v.optional(MetadataSchema),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-capture-abc123'] }),
          ),
        ),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureId: t.procedure
    .input(v.object({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({ voids: v.pipe(v.array(VoidSchema), v.description('The list of voids.')) }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              voids: [
                {
                  voidId: 'void_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  status: 'succeeded',
                  amount: '1.00',
                  metadata: { customer_id: 'cust_12345', reason: 'customer_request' },
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0x789012345678901234567890abcdef1234567890abcdef1234567890abcdef12',
                      network: 'base',
                    },
                  ],
                  createdAt: '2025-06-15T12:30:00.000Z',
                  updatedAt: '2025-06-15T12:31:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        metadata: v.optional(MetadataSchema),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-void-abc123'] }),
          ),
        ),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
      }),
    )
    .output(VoidSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoidsVoidId: t.procedure
    .input(v.object({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }))
    .output(VoidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            refunds: v.pipe(v.array(RefundSchema), v.description('The list of refunds.')),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              refunds: [
                {
                  refundId: 'refund_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  paymentSessionId: 'paymentSession_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  source: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    asset: 'usdc',
                  },
                  status: 'succeeded',
                  amount: '0.50',
                  metadata: { customer_id: 'cust_12345', order_reference: 'order-67890' },
                  reason: 'Customer returned the item.',
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                      network: 'base',
                    },
                  ],
                  createdAt: '2025-06-15T12:40:00.000Z',
                  updatedAt: '2025-06-15T12:41:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      v.object({
        paymentSessionId: PaymentSessionIdSchema,
        source: v.pipe(
          RefundSourceSchema,
          v.description(
            'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
          ),
          v.metadata({
            examples: [
              { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
            ],
          }),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
            ),
            v.metadata({ examples: ['0.50'] }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The reason for the refund.'),
            v.metadata({ examples: ['Customer returned the item.'] }),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        externalReferenceId: v.optional(
          v.pipe(
            ExternalReferenceIdSchema,
            v.description(
              "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
            ),
            v.metadata({ examples: ['merchant-refund-abc123'] }),
          ),
        ),
        customerDisplay: v.optional(
          v.pipe(
            OperationCustomerDisplaySchema,
            v.description(
              "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
            ),
            v.metadata({ examples: [{ referenceCode: 'REF-ABC123' }] }),
          ),
        ),
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefundsRefundId: t.procedure
    .input(v.object({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }))
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Mandates: t.procedure
    .input(
      v.object({
        address: v.optional(BlockchainAddressSchema),
        network: v.optional(PaymentSourceNetworkSchema),
        status: v.optional(MandateStatusSchema),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            mandates: v.pipe(v.array(MandateSchema), v.description('The list of mandates.')),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              mandates: [
                {
                  mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  asset: 'usdc',
                  source: {
                    address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    network: 'base',
                    asset: 'usdc',
                  },
                  policy: {
                    maxPerAuthorization: '50.00',
                    maxPerPeriod: { amount: '500.00', period: 'month' },
                  },
                  status: 'approval_succeeded',
                  expiresAt: '2027-06-15T12:00:00.000Z',
                  revocationUrl:
                    'https://payments.coinbase.com/mandates/mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad/revoke',
                  approvalRedirect: {
                    failureUrl: 'https://merchant.example.com/mandate/approval/failed',
                    successUrl: 'https://merchant.example.com/mandate/approval/success',
                  },
                  revocationRedirect: {
                    failureUrl: 'https://merchant.example.com/mandate/revocation/failed',
                    successUrl: 'https://merchant.example.com/mandate/revocation/success',
                  },
                  approvedAt: '2025-06-15T12:05:00.000Z',
                  createdAt: '2025-06-15T12:00:00.000Z',
                  updatedAt: '2025-06-15T12:05:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Mandates: t.procedure
    .input(CreateMandateRequestSchema)
    .output(MandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateId: t.procedure
    .input(v.object({ mandateId: MandateIdSchema }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdCancel: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional human-readable reason for canceling the mandate.'),
            v.metadata({ examples: ['Customer canceled their subscription.'] }),
          ),
        ),
      }),
    )
    .output(MandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocations: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            revocations: v.pipe(
              v.array(RevocationSchema),
              v.description('The list of revocations for the mandate, most recent first.'),
            ),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              revocations: [
                {
                  revocationId: 'revocation_1a7f2b93-4c5d-4e6f-8a9b-0c1d2e3f4a5b',
                  mandateId: 'mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  status: 'succeeded',
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xdef456789012345678901234567890abcdef1234567890abcdef1234567890ab',
                      network: 'base',
                    },
                  ],
                  createdAt: '2026-08-21T14:10:00.000Z',
                  updatedAt: '2026-08-21T14:12:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsRevocationId: t.procedure
    .input(v.object({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }))
    .output(RevocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdRevocationsWallet: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        optionId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
          ),
          v.metadata({ examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'] }),
        ),
        signedPayloads: v.pipe(
          v.array(OnchainSignedPayloadSchema),
          v.description(
            'The processed payloads from the customer, corresponding to the payloads in the selected option.',
          ),
          v.metadata({
            examples: [
              [
                {
                  payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional human-readable reason for revoking the spending allowance.'),
            v.metadata({ examples: ['Customer requested that the allowance be removed.'] }),
          ),
        ),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(RevocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsWalletOptions: t.procedure
    .input(v.object({ mandateId: MandateIdSchema }))
    .output(WalletMandateRevocationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovals: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            approvals: v.pipe(
              v.array(ApprovalSchema),
              v.description('The list of approvals for the mandate, most recent first.'),
            ),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              approvals: [
                {
                  approvalId: 'approval_5f0e9d8c-7b6a-4321-fedc-ba0987654321',
                  status: 'succeeded',
                  source: {
                    address: '0xAbC1234567890aBcDeF1234567890AbCdEf123456',
                    network: 'base',
                    asset: 'usdc',
                  },
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                      network: 'base',
                    },
                  ],
                  createdAt: '2025-06-15T12:04:00.000Z',
                  updatedAt: '2025-06-15T12:05:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsApprovalId: t.procedure
    .input(v.object({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }))
    .output(ApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdApprovalsWallet: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        optionId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
          ),
          v.metadata({ examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
        ),
        signedPayloads: v.pipe(
          v.array(OnchainSignedPayloadSchema),
          v.description(
            'The processed payloads from the customer, corresponding to the payloads in the selected option.',
          ),
          v.metadata({
            examples: [
              [
                {
                  payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
        ),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(ApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsWalletOptions: t.procedure
    .input(
      v.object({
        mandateId: MandateIdSchema,
        addresses: v.pipe(
          v.array(BlockchainAddressSchema),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
        network: v.optional(PaymentSourceNetworkSchema),
        asset: v.optional(AssetSchema),
      }),
    )
    .output(WalletMandateApprovalOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AcceptanceTopUpLinks: t.procedure
    .input(CreateTopUpLinkRequestSchema)
    .output(TopUpLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disbursements: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
        status: v.optional(PaymentActionStatusSchema),
        sourceAccountId: v.optional(v.string()),
        externalReferenceId: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            disbursements: v.pipe(
              v.array(DisbursementSchema),
              v.description('The list of disbursements.'),
            ),
          }),
          ListResponseSchema,
        ]),
        v.metadata({
          examples: [
            {
              disbursements: [
                {
                  disbursementId: 'disbursement_82c879c1-84e1-44ed-a8c2-1ac239cf09ad',
                  source: {
                    accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                    asset: 'usdc',
                  },
                  target: { coinbaseUserId: 'coinbase_user_abc123' },
                  amount: '25.00',
                  asset: 'usdc',
                  status: 'succeeded',
                  reason: 'Goodwill disbursement for delayed shipment.',
                  externalReferenceId: 'disbursement-2026-04-1234',
                  customerDisplay: { merchantName: 'Acme Store', referenceCode: 'REF-ABC123' },
                  metadata: { customer_id: 'cust_12345', order_id: 'order_67890' },
                  onchainTransactions: [
                    {
                      transactionHash:
                        '0xabc123def456789012345678901234567890abcdef1234567890abcdef123456',
                      network: 'base',
                    },
                  ],
                  createdAt: '2026-04-17T17:00:00.000Z',
                  updatedAt: '2026-04-17T17:05:00.000Z',
                },
              ],
              nextPageToken: 'eyJsYXN0X2lkIjogImFiYzEyMyIsICJ0aW1lc3RhbXAiOiAxNzA3ODIzNzAxfQ==',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Disbursements: t.procedure
    .input(CreateDisbursementRequestSchema)
    .output(DisbursementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisbursementsDisbursementId: t.procedure
    .input(v.object({ disbursementId: DisbursementIdSchema }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsers: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        pageToken: v.optional(v.string()),
        sort: v.optional(v.array(v.picklist(['createdAt=asc', 'createdAt=desc']))),
      }),
    )
    .output(
      v.intersect([
        v.object({
          endUsers: v.pipe(v.array(EndUserSchema), v.description('The list of end users.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsers: t.procedure
    .input(
      v.object({
        userId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        authenticationMethods: AuthenticationMethodsSchema,
        evmAccount: v.optional(
          v.pipe(
            v.object({
              createSmartAccount: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
                ),
                v.metadata({ examples: [true] }),
              ),
              enableSpendPermissions: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('If true, enables spend permissions for the EVM smart account.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            }),
            v.description('Configuration for creating an EVM account for the end user.'),
          ),
        ),
        solanaAccount: v.optional(
          v.pipe(
            v.object({
              createSmartAccount: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Only false is a valid option since currently smart accounts on Solana are not supported.',
                ),
                v.metadata({ examples: [false] }),
              ),
            }),
            v.description('Configuration for creating a Solana account for the end user.'),
          ),
        ),
      }),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersAuthValidateToken: t.procedure
    .input(
      v.pipe(
        v.object({
          accessToken: v.pipe(
            v.string(),
            v.description('The access token in JWT format to verify.'),
            v.metadata({
              examples: [
                'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
              ],
            }),
          ),
        }),
        v.description("The request body for a developer to verify an end user's access token."),
      ),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersUserId: t.procedure
    .input(v.object({ userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)) }))
    .output(EndUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersLookup: t.procedure
    .input(
      v.partial(
        v.object({
          email: EmailSchema,
          oauthProvider: OAuth2ProviderTypeSchema,
          oauthSubject: v.string(),
          phoneNumber: PhoneNumberSchema,
          siweAddress: BlockchainAddressSchema,
        }),
      ),
    )
    .output(
      v.object({
        endUsers: v.pipe(
          v.array(EndUserSchema),
          v.description('The list of end users matching the lookup.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvm: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        body: v.object({}),
      }),
    )
    .output(v.object({ evmAccount: EndUserEvmAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvmSmartAccount: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        enableSpendPermissions: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, enables spend permissions for the EVM smart account.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(v.object({ evmSmartAccount: EndUserEvmSmartAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdSolana: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        body: v.object({}),
      }),
    )
    .output(v.object({ solanaAccount: EndUserSolanaAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersImport: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        keyType: v.pipe(
          v.picklist(['evm', 'solana']),
          v.description(
            'The type of key being imported. Determines what type of account will be associated for the end user.',
          ),
          v.metadata({ examples: ['evm'] }),
        ),
      }),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProducts: t.procedure
    .input(
      v.object({
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        network: v.optional(BorrowProductNetworkSchema),
        protocol: v.optional(BorrowProductProtocolSchema),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            borrowProducts: v.pipe(
              v.array(BorrowProductSchema),
              v.description(
                'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
              ),
            ),
          }),
          v.description('Response containing a list of borrow products.'),
        ),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId: t.procedure
    .input(
      v.object({
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        borrowProductId: BorrowProductIdSchema,
      }),
    )
    .output(BorrowProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded transaction to sign, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signedTransaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded signed transaction, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        network: v.pipe(
          v.picklist([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]),
          v.description('The network to send the transaction to.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
          ),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    )
    .output(
      v.object({
        transactionHash: v.pipe(
          v.string(),
          v.description('The hash of the transaction, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        to: v.pipe(
          BlockchainAddressSchema,
          v.description('The 0x-prefixed address of the recipient.'),
          v.metadata({ examples: ['0x1234567890123456789012345678901234567890'] }),
        ),
        amount: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
          v.metadata({ examples: ['1.50'] }),
        ),
        network: v.pipe(
          v.picklist([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]),
          v.description('The EVM network to send USDC on.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        useCdpPaymaster: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
            ),
            v.metadata({
              examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          transactionHash: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
            ),
            v.metadata({
              examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
            }),
          ),
          userOpHash: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
            ),
            v.metadata({
              examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        vaultIds: v.optional(
          v.pipe(
            v.array(VaultIdSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            lendPositions: v.pipe(
              v.array(LendPositionSchema),
              v.description(
                'The lend positions on this page. Empty when no matching positions remain.',
              ),
            ),
          }),
          v.description("The account's non-zero lend positions in project-owned vaults."),
        ),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        body: EoaVaultDepositRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        body: EoaVaultWithdrawRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the message, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account belonging to the end user.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        typedData: EIP712MessageSchema,
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the typed data, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date until which the delegation is valid.'),
          v.metadata({ examples: ['2026-02-03T10:35:00Z'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date until which the delegation is valid.'),
          v.metadata({ examples: ['2026-02-03T10:35:00Z'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date until which the delegation is valid.'),
          v.metadata({ examples: ['2026-02-03T10:35:00Z'] }),
        ),
        walletSecretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
      }),
    )
    .output(
      v.object({
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date until which the delegation is valid.'),
          v.metadata({ examples: ['2026-02-03T10:35:00Z'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description('The 0x-prefixed address of the EVM account to delegate.'),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        delegationOperationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The unique identifier for the delegation operation. Use this to poll the operation status.',
          ),
          v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        useCdpPaymaster: v.pipe(
          v.boolean(),
          v.description('Whether to use the CDP Paymaster for the user operation.'),
          v.metadata({ examples: [true] }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
            ),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        dataSuffix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]+$/)),
            v.description(
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            ),
            v.metadata({
              examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            borrowPositions: v.pipe(
              v.array(BorrowPositionSchema),
              v.description('The borrow positions held by the smart account.'),
            ),
          }),
          v.description('Response containing a list of borrow positions.'),
        ),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        borrowProductId: BorrowProductIdSchema,
        collateralAmount: v.pipe(
          PositiveDecimalSchema,
          v.description(
            'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
          ),
          v.metadata({ examples: ['1'] }),
        ),
        loanAmount: v.pipe(
          PositiveDecimalSchema,
          v.description(
            'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
          ),
          v.metadata({ examples: ['100'] }),
        ),
        walletSecretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        useCdpPaymaster: v.pipe(
          v.boolean(),
          v.description(
            'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
          ),
          v.metadata({ examples: [false] }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
            ),
            v.metadata({
              examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
        ),
        paymasterContext: v.optional(
          v.pipe(
            PaymasterContextSchema,
            v.description(
              'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            ),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        borrowProductId: BorrowProductIdSchema,
        addCollateralAmount: v.optional(
          v.pipe(
            PositiveDecimalSchema,
            v.description(
              'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        removeCollateralAmount: v.optional(
          v.pipe(
            PositiveDecimalSchema,
            v.description(
              'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        repayLoanAmount: v.optional(
          v.pipe(
            PositiveDecimalSchema,
            v.description(
              'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
            ),
            v.metadata({ examples: ['100'] }),
          ),
        ),
        borrowLoanAmount: v.optional(
          v.pipe(
            PositiveDecimalSchema,
            v.description(
              'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
            ),
            v.metadata({ examples: ['100'] }),
          ),
        ),
        walletSecretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        useCdpPaymaster: v.pipe(
          v.boolean(),
          v.description(
            'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
          ),
          v.metadata({ examples: [false] }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
            ),
            v.metadata({
              examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
        ),
        paymasterContext: v.optional(
          v.pipe(
            PaymasterContextSchema,
            v.description(
              'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            ),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        borrowProductId: BorrowProductIdSchema,
        walletSecretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.description(
            'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
          ),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        useCdpPaymaster: v.pipe(
          v.boolean(),
          v.description(
            'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
          ),
          v.metadata({ examples: [false] }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
            ),
            v.metadata({
              examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
        ),
        paymasterContext: v.optional(
          v.pipe(
            PaymasterContextSchema,
            v.description(
              'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            ),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        body: SmartAccountVaultDepositRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        body: SmartAccountVaultWithdrawRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The base64 encoded arbitrary message to sign.'),
          v.metadata({ examples: ['SGVsbG8sIHdvcmxk'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the message, as a base58 encoded string.'),
          v.metadata({
            examples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        network: v.optional(
          v.pipe(
            v.picklist(['solana', 'solana-devnet']),
            v.description(
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            ),
            v.metadata({ examples: ['solana-devnet'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The base64 encoded transaction to sign.'),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signedTransaction: v.pipe(
          v.string(),
          v.description('The base64 encoded signed transaction.'),
          v.metadata({
            examples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        paymentRequired: v.pipe(
          X402PaymentRequiredSchema,
          v.description(
            'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
          ),
        ),
        acceptsIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
          ),
          v.metadata({ examples: [0] }),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            "The base58 encoded address of the end user's Solana account to sign with.",
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        paymentPayload: v.pipe(
          X402PaymentPayloadSchema,
          v.description(
            'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
          v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        ),
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description(
            'The base58 encoded address of the Solana account belonging to the end user.',
          ),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send the transaction to.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          ),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        transactionSignature: v.pipe(
          v.string(),
          v.description('The base58 encoded transaction signature.'),
          v.metadata({
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        projectID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.metadata({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        ),
        to: v.pipe(
          BlockchainAddressSchema,
          v.description('The base58 encoded address of the recipient.'),
          v.metadata({ examples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'] }),
        ),
        amount: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").'),
          v.metadata({ examples: ['1.50'] }),
        ),
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send USDC on.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        createRecipientAta: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        walletSecretId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,100}$/)),
            v.description(
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            ),
            v.metadata({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
          ),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        transactionSignature: v.pipe(
          v.string(),
          v.description('The base58 encoded transaction signature.'),
          v.metadata({
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccounts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          accounts: v.pipe(v.array(EvmAccountSchema), v.description('The list of EVM accounts.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsAddress: t.procedure
    .input(v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmAccountsAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
        ),
        accountPolicy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ),
            v.description(
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        ),
      }),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsByNameName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSendTransaction: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: v.pipe(
          v.picklist([
            'base',
            'base-sepolia',
            'ethereum',
            'ethereum-sepolia',
            'avalanche',
            'polygon',
            'optimism',
            'arbitrum',
            'arbitrum-sepolia',
            'world',
            'world-sepolia',
          ]),
          v.description('The network to send the transaction to.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
          ),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    )
    .output(
      v.object({
        transactionHash: v.pipe(
          v.string(),
          v.description('The hash of the transaction, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTransaction: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        transaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded transaction to sign, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        ),
      }),
    )
    .output(
      v.object({
        signedTransaction: v.pipe(
          v.string(),
          v.description('The RLP-encoded signed transaction, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSign: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        hash: v.pipe(
          v.string(),
          v.description('The arbitrary 32 byte hash to sign.'),
          v.metadata({
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the hash, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignMessage: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        message: v.pipe(
          v.string(),
          v.description('The message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the message, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTypedData: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        domain: EIP712DomainSchema,
        types: EIP712TypesSchema,
        primaryType: v.pipe(
          v.string(),
          v.description(
            'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
          ),
          v.metadata({ examples: ['PermitTransferFrom'] }),
        ),
        message: v.pipe(
          v.object({}),
          v.description(
            'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
          ),
          v.metadata({
            examples: [
              {
                permitted: {
                  token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                  amount: '1000000',
                },
                spender: '0x1111111254EEB25477B68fb85Ed929f73A960582',
                nonce: '0',
                deadline: '1716239020',
              },
            ],
          }),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the typed data, as a 0x-prefixed hex string.'),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressEip7702Delegation: t.procedure
    .input(
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        delegationOperationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The unique identifier for the delegation operation. Use this to poll the operation status.',
          ),
          v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmEip7702DelegationOperationsDelegationOperationId: t.procedure
    .input(
      v.object({
        delegationOperationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    )
    .output(EvmEip7702DelegationOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccounts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          accounts: v.pipe(
            v.array(EvmSmartAccountSchema),
            v.description('The list of Smart Accounts.'),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccounts: t.procedure
    .input(
      v.object({
        owners: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/))),
          v.description(
            'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
          ),
          v.metadata({ examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-smart-wallet'] }),
          ),
        ),
      }),
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsByNameName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsImport: t.procedure
    .input(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
        ),
        accountPolicy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        ),
      }),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressExport: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .output(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsExportByNameName: t.procedure
    .input(
      v.object({
        name: v.string(),
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .output(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddress: t.procedure
    .input(v.object({ address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)) }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmSmartAccountsAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-smart-account'] }),
          ),
        ),
      }),
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperations: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The URL of the paymaster to use for the user operation.'),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
        dataSuffix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]+$/)),
            v.description(
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            ),
            v.metadata({
              examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: EvmUserOperationNetworkSchema,
        calls: v.pipe(
          v.array(EvmCallSchema),
          v.description('The list of calls to make from the Smart Account.'),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The URL of the paymaster to use for the user operation.'),
            v.metadata({ examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'] }),
          ),
        ),
        paymasterContext: v.optional(PaymasterContextSchema),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        userOpHash: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{64}$/)),
        signature: v.pipe(
          v.string(),
          v.description(
            'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
          ),
          v.metadata({
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissions: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: SpendPermissionNetworkSchema,
        spender: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description(
            "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
          ),
          v.metadata({ examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'] }),
        ),
        token: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description(
            'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
          ),
          v.metadata({ examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'] }),
        ),
        allowance: v.pipe(
          v.string(),
          v.description(
            'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
          ),
          v.metadata({ examples: ['1000000000000000000'] }),
        ),
        period: v.pipe(
          v.string(),
          v.description(
            'Time duration for resetting used allowance on a recurring basis (seconds).',
          ),
          v.metadata({ examples: ['86400'] }),
        ),
        start: v.pipe(
          v.string(),
          v.description('The start time for this spend permission, in Unix seconds.'),
          v.metadata({ examples: ['0'] }),
        ),
        end: v.pipe(
          v.string(),
          v.description('The expiration time for this spend permission, in Unix seconds.'),
          v.metadata({ examples: ['281474976710655'] }),
        ),
        salt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
            ),
            v.metadata({
              examples: [
                '95959551014433038874972658238091428449162862973207257628575040053304171156143',
              ],
            }),
          ),
        ),
        extraData: v.optional(
          v.pipe(
            v.string(),
            v.description('Arbitrary data to include in the permission.'),
            v.metadata({ examples: ['0x'] }),
          ),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The paymaster URL of the spend permission.'),
            v.metadata({ examples: ['https://paymaster.cdp.coinbase.com'] }),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressSpendPermissionsList: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          spendPermissions: v.pipe(
            v.array(SpendPermissionResponseObjectSchema),
            v.description('The spend permissions for the smart account.'),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissionsRevoke: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: SpendPermissionNetworkSchema,
        permissionHash: v.pipe(
          v.string(),
          v.description('The hash of the spend permission to revoke.'),
          v.metadata({
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
        ),
        paymasterUrl: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The paymaster URL of the spend permission.'),
            v.metadata({ examples: ['https://paymaster.cdp.coinbase.com'] }),
          ),
        ),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaults: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            vaults: v.pipe(
              v.array(VaultSchema),
              v.description('The list of vaults created by the project.'),
            ),
          }),
          v.description('Response containing a list of vaults.'),
        ),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaultsVaultId: t.procedure
    .input(v.object({ vaultId: VaultIdSchema }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendPositions: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        vaultIds: v.optional(
          v.pipe(
            v.array(VaultIdSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            lendPositions: v.pipe(
              v.array(LendPositionSchema),
              v.description(
                'The lend positions on this page. Empty when no matching positions remain.',
              ),
            ),
          }),
          v.description(
            'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
          ),
        ),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendRedeemFees: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: EoaVaultRedeemFeesRequestSchema,
      }),
    )
    .output(EoaVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendRedeemFees: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: SmartAccountVaultRedeemFeesRequestSchema,
      }),
    )
    .output(SmartAccountVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendDeposit: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: DepositToVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: DepositToVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendWithdraw: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: WithdrawFromVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        body: WithdrawFromVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSwapsQuote: t.procedure
    .input(
      v.object({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        signerAddress: v.optional(SignerAddressSchema),
        gasPrice: v.optional(GasPriceSchema),
        slippageBps: v.optional(SlippageBpsSchema),
      }),
    )
    .output(GetSwapPriceResponseWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSwaps: t.procedure
    .input(
      v.object({
        network: EvmSwapsNetworkSchema,
        toToken: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description('The 0x-prefixed contract address of the token to receive.'),
          v.metadata({ examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'] }),
        ),
        fromToken: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description('The 0x-prefixed contract address of the token to send.'),
          v.metadata({ examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'] }),
        ),
        fromAmount: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description(
            'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
          ),
          v.metadata({ examples: ['1000000000000000000'] }),
        ),
        taker: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
          v.description(
            'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
          ),
          v.metadata({ examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'] }),
        ),
        signerAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^0x[a-fA-F0-9]{40}$/)),
            v.description(
              'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
            ),
            v.metadata({ examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'] }),
          ),
        ),
        gasPrice: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
            ),
            v.metadata({ examples: ['1000000000'] }),
          ),
        ),
        slippageBps: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 100),
          v.description(
            'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(CreateSwapQuoteResponseWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmTokenBalancesNetworkAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: ListEvmTokenBalancesNetworkSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          balances: v.pipe(
            v.array(TokenBalanceSchema),
            v.description('The list of EVM token balances.'),
            v.metadata({
              examples: [
                [
                  {
                    amount: { amount: '1250000000000000000', decimals: 18 },
                    token: {
                      network: 'base',
                      symbol: 'ETH',
                      name: 'ether',
                      contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                    },
                  },
                  {
                    amount: { amount: '123456', decimals: 6 },
                    token: {
                      network: 'base',
                      symbol: 'USDC',
                      name: 'USD Coin',
                      contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                    },
                  },
                ],
              ],
            }),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmFaucet: t.procedure
    .input(
      v.object({
        network: v.pipe(
          v.picklist(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi']),
          v.description('The network to request funds from.'),
          v.metadata({ examples: ['base-sepolia'] }),
        ),
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
          v.description(
            'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
          ),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        token: v.pipe(
          v.picklist(['eth', 'usdc', 'eurc', 'cbbtc']),
          v.description('The token to request funds for.'),
          v.metadata({ examples: ['eth'] }),
        ),
      }),
    )
    .output(
      v.object({
        transactionHash: v.pipe(
          v.string(),
          v.description(
            'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
          ),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePolicies: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
        scope: v.optional(v.picklist(['project', 'account'])),
      }),
    )
    .output(
      v.intersect([
        v.object({
          policies: v.pipe(v.array(PolicySchema), v.description('The list of policies.')),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePolicies: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        scope: v.pipe(
          v.picklist(['project', 'account']),
          v.description('The scope of the policy.'),
          v.metadata({ examples: ['project'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ,.]{1,50}$/)),
            v.description(
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            ),
            v.metadata({ examples: ['Default policy'] }),
          ),
        ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEngineSimulate: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        body: SimulatePoliciesRequestSchema,
      }),
    )
    .output(PolicySimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ,.]{1,50}$/)),
            v.description(
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            ),
            v.metadata({ examples: ['Default policy'] }),
          ),
        ),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdPause: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
        resumeAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
            ),
            v.metadata({ examples: ['2026-09-30T12:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdResume: t.procedure
    .input(
      v.object({
        groupType: v.optional(PolicyGroupTypeSchema),
        policyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccounts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          accounts: v.pipe(
            v.array(SolanaAccountSchema),
            v.description('The list of Solana accounts.'),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
          accountPolicy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description('The ID of the account-level policy to apply to the account.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        }),
      ),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsAddress: t.procedure
    .input(v.object({ address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SolanaAccountsAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-wallet'] }),
          ),
        ),
        accountPolicy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ),
            v.description(
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
        ),
      }),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsByNameName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsImport: t.procedure
    .input(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)),
            v.description(
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            ),
            v.metadata({ examples: ['my-solana-wallet'] }),
          ),
        ),
      }),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressExport: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .output(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsExportByNameName: t.procedure
    .input(
      v.object({
        name: v.string(),
        exportEncryptionKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .output(
      v.object({
        encryptedPrivateKey: v.pipe(
          v.string(),
          v.description(
            'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
          ),
          v.metadata({ examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignTransaction: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        network: v.optional(
          v.pipe(
            v.picklist(['solana', 'solana-devnet']),
            v.description(
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            ),
            v.metadata({ examples: ['solana-devnet'] }),
          ),
        ),
        transaction: v.pipe(
          v.string(),
          v.description('The base64 encoded transaction to sign.'),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
      }),
    )
    .output(
      v.object({
        signedTransaction: v.pipe(
          v.string(),
          v.description('The base64 encoded signed transaction.'),
          v.metadata({
            examples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignMessage: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        message: v.pipe(
          v.string(),
          v.description('The arbitrary message to sign.'),
          v.metadata({ examples: ['Hello, world!'] }),
        ),
        encoding: v.optional(
          v.pipe(
            v.picklist(['utf8', 'base64']),
            v.description(
              'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
            ),
            v.metadata({ examples: ['utf8'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        signature: v.pipe(
          v.string(),
          v.description('The signature of the message, as a base58 encoded string.'),
          v.metadata({
            examples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsSendTransaction: t.procedure
    .input(
      v.object({
        network: v.pipe(
          v.picklist(['solana', 'solana-devnet']),
          v.description('The Solana network to send the transaction to.'),
          v.metadata({ examples: ['solana-devnet'] }),
        ),
        transaction: v.pipe(
          v.string(),
          v.description(
            'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
          ),
          v.metadata({
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        ),
        useCdpSponsor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        transactionSignature: v.pipe(
          v.string(),
          v.description('The base58 encoded transaction signature.'),
          v.metadata({
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaFaucet: t.procedure
    .input(
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          v.description('The address to request funds to, which is a base58-encoded string.'),
          v.metadata({ examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'] }),
        ),
        token: v.pipe(
          v.picklist(['sol', 'usdc', 'cbtusd']),
          v.description('The token to request funds for.'),
          v.metadata({ examples: ['sol'] }),
        ),
      }),
    )
    .output(
      v.object({
        transactionSignature: v.pipe(
          v.string(),
          v.description('The signature identifying the transaction that requested the funds.'),
          v.metadata({
            examples: [
              '4dje1d24iG2FfxwxTJJt8VSTtYXNc6AAuJwngtL97TJSqqPD3pgRZ7uh4szoU6WDrKyFTBgaswkDrCr7BqWjQqqK',
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaTokenBalancesNetworkAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        network: ListSolanaTokenBalancesNetworkSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          balances: v.pipe(
            v.array(SolanaTokenBalanceSchema),
            v.description('The list of Solana token balances.'),
            v.metadata({
              examples: [
                [
                  {
                    amount: { amount: '1250000000', decimals: 9 },
                    token: {
                      symbol: 'SOL',
                      name: 'Solana',
                      mintAddress: 'So11111111111111111111111111111111111111111',
                    },
                  },
                  {
                    amount: { amount: '123456000', decimals: 6 },
                    token: {
                      symbol: 'USDC',
                      name: 'USD Coin',
                      mintAddress: '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU',
                    },
                  },
                ],
              ],
            }),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataQueryRun: t.procedure
    .input(OnchainDataQuerySchema)
    .output(OnchainDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQueryGrammar: t.procedure
    .output(
      v.pipe(
        v.string(),
        v.description('The ANTLR4 grammar for the SQL API.'),
        v.metadata({
          examples: ['grammar SqlQuery; query: cteClause? unionStatement SEMICOLON? EOF;'],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQuerySchema: t.procedure
    .input(
      v.object({
        database: v.optional(v.picklist(['base', 'base_sepolia', 'solana', 'hyperevm']), 'base'),
        table: v.optional(v.string()),
      }),
    )
    .output(OnchainDataSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenOwnershipNetworkAddress: t.procedure
    .input(
      v.object({
        network: v.picklist(['base', 'base-sepolia']),
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
      }),
    )
    .output(AccountTokenAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenBalancesNetworkAddress: t.procedure
    .input(
      v.object({
        address: v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{40}$/)),
        network: ListEvmTokenBalancesNetworkSchema,
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          balances: v.pipe(
            v.array(TokenBalanceSchema),
            v.description('The list of EVM token balances.'),
            v.metadata({
              examples: [
                [
                  {
                    amount: { amount: '1250000000000000000', decimals: 18 },
                    token: {
                      network: 'base',
                      symbol: 'ETH',
                      name: 'ether',
                      contractAddress: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
                    },
                  },
                  {
                    amount: { amount: '123456', decimals: 6 },
                    token: {
                      network: 'base',
                      symbol: 'USDC',
                      name: 'USD Coin',
                      contractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                    },
                  },
                ],
              ],
            }),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptions: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(WebhookSubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataWebhooksSubscriptions: t.procedure
    .input(WebhookSubscriptionRequestSchema)
    .output(WebhookSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    )
    .output(WebhookSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        description: v.optional(WebhookDescriptionSchema),
        eventTypes: v.pipe(
          v.array(EventTypeSchema),
          v.description(
            'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
          ),
          v.metadata({ examples: [['onchain.activity.detected']] }),
        ),
        isEnabled: v.pipe(
          v.boolean(),
          v.description('Whether the subscription is enabled.'),
          v.metadata({ examples: [false] }),
        ),
        target: WebhookTargetSchema,
        metadata: v.optional(WebhookMetadataSchema),
        labels: v.optional(
          v.pipe(
            WebhookRequestLabelsSchema,
            v.metadata({
              examples: [
                {
                  network: 'base-mainnet',
                  contract_address: '0xcd1f9777571493aeacb7eae45cd30a226d3e612d',
                  event_name: 'Burn',
                },
                {
                  network: 'base-mainnet',
                  contract_address: '0xbac4a9428ea707c51f171ed9890c3c2fa810305d',
                  event_name: 'PriceUpdated',
                },
                {
                  network: 'base-mainnet',
                  contract_address: '0x45c6e6a47a711b14d8357d5243f46704904578e3',
                  event_name: 'Deposit',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(WebhookSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdEvents: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        minCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        maxCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        eventTypeNames: v.optional(v.string()),
      }),
    )
    .output(WebhookEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatches: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
        pageToken: v.optional(v.string()),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[a-f0-9\-]{36}$/),
          ),
        ),
        minCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        maxCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        eventTypes: v.optional(v.string()),
        status: v.optional(WebhookMatchStatusSchema),
      }),
    )
    .output(WebhookMatchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        matchId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
      }),
    )
    .output(WebhookMatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
        pageToken: v.optional(v.string()),
        matchId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(/^[a-f0-9\-]{36}$/),
          ),
        ),
      }),
    )
    .output(WebhookDeliveryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(/^[a-f0-9\-]{36}$/),
        ),
        deliveryId: v.string(),
      }),
    )
    .output(WebhookDeliveryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Verify: t.procedure
    .input(
      v.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      v.object({
        isValid: v.pipe(
          v.boolean(),
          v.description('Indicates whether the payment is valid.'),
          v.metadata({ examples: [false] }),
        ),
        invalidReason: v.optional(X402VerifyInvalidReasonSchema),
        invalidMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('The message describing the invalid reason.'),
            v.metadata({ examples: ['Insufficient funds'] }),
          ),
        ),
        payer: v.pipe(
          BlockchainAddressSchema,
          v.description(
            'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
          ),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        extra: v.optional(
          v.pipe(
            v.any(),
            v.description('Optional scheme-specific verify metadata returned by the facilitator.'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Settle: t.procedure
    .input(
      v.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      v.object({
        success: v.pipe(
          v.boolean(),
          v.description('Indicates whether the payment settlement is successful.'),
          v.metadata({ examples: [false] }),
        ),
        errorReason: v.optional(X402SettleErrorReasonSchema),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('The message describing the error reason.'),
            v.metadata({ examples: ['Insufficient funds'] }),
          ),
        ),
        payer: v.pipe(
          BlockchainAddressSchema,
          v.description(
            'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
          ),
          v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        ),
        transaction: v.pipe(
          v.pipe(v.string(), v.regex(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)),
          v.description(
            'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
          ),
          v.metadata({
            examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
          }),
        ),
        network: v.pipe(
          v.string(),
          v.description('The network where the settlement occurred.'),
          v.metadata({ examples: ['base'] }),
        ),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.description('The amount that was settled, in atomic units.'),
            v.metadata({ examples: ['1000000'] }),
          ),
        ),
        extra: v.optional(
          v.pipe(
            v.any(),
            v.description('Optional scheme-specific success metadata returned by the facilitator.'),
            v.metadata({
              examples: [
                {
                  chargedAmount: '1000000',
                  channelState: {
                    channelId: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
                    balance: '9000000',
                    totalClaimed: '1000000',
                    withdrawRequestedAt: 0,
                    refundNonce: '0',
                  },
                  voucherState: {
                    signedMaxClaimable: '1000000',
                    signature:
                      '0xf3746613c2d920b5fdabc0856f2aeb2d4f88ee6037b8cc5d04a71a4462f134801234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b',
                  },
                },
              ],
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402Supported: t.procedure
    .output(
      v.object({
        kinds: v.pipe(
          v.array(X402SupportedPaymentKindSchema),
          v.description('The list of supported payment kinds.'),
          v.metadata({
            examples: [
              [
                { x402Version: 2, scheme: 'exact', network: 'eip155:8453' },
                { x402Version: 2, scheme: 'exact', network: 'eip155:84532' },
                { x402Version: 2, scheme: 'exact', network: 'eip155:137' },
                { x402Version: 2, scheme: 'exact', network: 'eip155:42161' },
                { x402Version: 2, scheme: 'exact', network: 'eip155:480' },
                { x402Version: 2, scheme: 'exact', network: 'eip155:143' },
                {
                  x402Version: 2,
                  scheme: 'exact',
                  network: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
                  extra: {
                    feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                    transactionVersions: [0],
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'exact',
                  network: 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',
                  extra: {
                    feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                    transactionVersions: [0],
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:8453',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:84532',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:137',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:42161',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:480',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'upto',
                  network: 'eip155:143',
                  extra: { facilitatorAddress: '0x8F5cB67B49555E614892b7233CFdDEBFB746E531' },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:8453',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:84532',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:137',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:42161',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:480',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                {
                  x402Version: 2,
                  scheme: 'batch-settlement',
                  network: 'eip155:143',
                  extra: {
                    receiverAuthorizer: '0x4A8F3c2e1D9b7F6a0E5c8b3d2a1f9e7C6D4B2A0f',
                    delegatedRefund: true,
                  },
                },
                { x402Version: 1, scheme: 'exact', network: 'base' },
                { x402Version: 1, scheme: 'exact', network: 'base-sepolia' },
                {
                  x402Version: 1,
                  scheme: 'exact',
                  network: 'solana',
                  extra: {
                    feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                    transactionVersions: [0],
                  },
                },
                {
                  x402Version: 1,
                  scheme: 'exact',
                  network: 'solana-devnet',
                  extra: {
                    feePayer: 'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                    transactionVersions: [0],
                  },
                },
              ],
            ],
          }),
        ),
        extensions: v.pipe(
          v.array(v.string()),
          v.description('The list of supported x402 extensions.'),
          v.metadata({ examples: [['bazaar', 'builder-code', 'eip2612GasSponsoring']] }),
        ),
        signers: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
          ),
          v.metadata({
            examples: [
              {
                'eip155:*': [
                  '0x8F5cB67B49555E614892b7233CFdDEBFB746E531',
                  '0x67B9CE703d9ce658d7C4ac3c289cEa112fE662Af',
                  '0x68A96F41ff1e9F2E7b591A931A4AD224e7C07863',
                  '0x97AcCe27D5069544480BDe0F04D9F47d7422a016',
                  '0xa32cCda98ba7529705a059Bd2d213Da8de10d101',
                ],
                'solana:*': [
                  'BENrLoUbndxoNMUS5JXApGMtNykLjFXXixMtpDwDR9SP',
                  'BFK9TLC3edb13K6v4YyH3DwPb5DSUpkWvb7XnqCL9b4F',
                  'D6ZhtNQ5nT9ZnTHUbqXZsTx5MH2rPFiBBggX4hY1WePM',
                  'GVJJ7rdGiXr5xaYbRwRbjfaJL7fmwRygFi1H6aGqDveb',
                  'Hc3sdEAsCGQcpgfivywog9uwtk8gUBUZgsxdME1EJy88',
                ],
              },
            ],
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryResources: t.procedure
    .input(
      v.object({
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['http'] }))),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(X402DiscoveryResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryMerchant: t.procedure
    .input(
      v.object({
        payTo: BlockchainAddressSchema,
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(X402DiscoveryMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoverySearch: t.procedure
    .input(
      v.object({
        query: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(400)),
            v.metadata({ examples: ['weather forecast'] }),
          ),
        ),
        network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eip155:8453'] }))),
        asset: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'] }),
          ),
        ),
        scheme: v.optional(v.pipe(v.string(), v.metadata({ examples: ['exact'] }))),
        payTo: v.optional(
          v.pipe(
            BlockchainAddressSchema,
            v.metadata({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
          ),
        ),
        urlSubstring: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
            v.metadata({ examples: ['api.example.com'] }),
          ),
        ),
        maxUsdPrice: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.00'] }))),
        extensions: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['bazaar']] }))),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(5)),
            v.metadata({ examples: [['weather', 'data']] }),
          ),
        ),
        bundleSlugs: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), v.maxCodePoints(64)),
              ),
              v.maxLength(5),
            ),
            v.metadata({ examples: [['defi-trading', 'onchain-data']] }),
          ),
        ),
        curatedOnly: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 20),
      }),
    )
    .output(X402SearchResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402DiscoveryMcp: t.procedure
    .input(X402McpRequestSchema)
    .output(X402McpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryBundles: t.procedure.output(X402BundlesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2X402DiscoveryBundlesBundleSlug: t.procedure
    .input(
      v.object({
        bundleSlug: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), v.maxCodePoints(64)),
          v.metadata({ examples: ['defi-trading'] }),
        ),
      }),
    )
    .output(X402BundleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Validate: t.procedure
    .input(X402ValidateRequestSchema)
    .output(X402ValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerifications: t.procedure
    .input(InitiateOnrampVerificationRequestSchema)
    .output(OnrampVerificationInitiationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerificationsVerificationIdSubmit: t.procedure
    .input(
      v.object({
        verificationId: OnrampVerificationIdSchema,
        otpCode: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{6}$/)),
          v.description('The 6-digit OTP code the user received.'),
          v.metadata({ examples: ['123456'] }),
        ),
      }),
    )
    .output(OnrampVerificationConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampOrders: t.procedure
    .input(
      v.object({
        agreementAcceptedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
            ),
            v.metadata({ examples: ['2025-04-24T00:00:00Z'] }),
          ),
        ),
        destinationAddress: v.pipe(
          BlockchainAddressSchema,
          v.description('The address the purchased crypto will be sent to.'),
        ),
        destinationNetwork: v.pipe(
          v.string(),
          v.description(
            "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
          ),
          v.metadata({ examples: ['base'] }),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
            ),
            v.metadata({ examples: ['test@example.com'] }),
          ),
        ),
        isQuote: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If true, this API will return a quote without creating any transaction.'),
        ),
        partnerOrderRef: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional partner order reference ID.'),
            v.metadata({ examples: ['order-1234'] }),
          ),
        ),
        partnerUserRef: v.pipe(
          v.string(),
          v.description(
            'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
          ),
          v.metadata({ examples: ['user-1234'] }),
        ),
        paymentAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
            ),
            v.metadata({ examples: ['100.00'] }),
          ),
        ),
        paymentCurrency: v.pipe(
          v.string(),
          v.description('The fiat currency to be converted to crypto.'),
          v.metadata({ examples: ['USD'] }),
        ),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
            ),
            v.metadata({ examples: ['+12055555555'] }),
          ),
        ),
        phoneNumberVerifiedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
            ),
            v.metadata({ examples: ['2025-04-24T00:00:00Z'] }),
          ),
        ),
        smsVerificationId: v.optional(
          v.pipe(
            OnrampVerificationIdSchema,
            v.description(
              "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
            ),
          ),
        ),
        emailVerificationId: v.optional(
          v.pipe(
            OnrampVerificationIdSchema,
            v.description(
              "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
            ),
          ),
        ),
        purchaseAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
            ),
            v.metadata({ examples: ['10.000000'] }),
          ),
        ),
        purchaseCurrency: v.pipe(
          v.string(),
          v.description(
            "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
          ),
          v.metadata({ examples: ['USDC'] }),
        ),
        clientIp: v.optional(
          v.pipe(
            v.string(),
            v.description('The IP address of the end user requesting the onramp transaction.'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
            ),
            v.metadata({ examples: ['pay.coinbase.com'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)),
            v.description(
              "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
            ),
            v.metadata({ examples: ['es-ES'] }),
          ),
        ),
        userAuthToken: v.optional(
          v.pipe(
            OnrampUserAuthTokenSchema,
            v.description(
              'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        order: OnrampOrderSchema,
        paymentLink: v.optional(OnrampPaymentLinkSchema),
        userAuthToken: v.optional(
          v.pipe(
            OnrampUserAuthTokenSchema,
            v.description(
              'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OnrampOrdersOrderId: t.procedure
    .input(v.object({ orderId: v.pipe(v.string(), v.regex(/^[a-f0-9\-]{36}$/)) }))
    .output(v.object({ order: OnrampOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampSessions: t.procedure
    .input(OnrampSessionRequestSchema)
    .output(v.object({ session: OnrampSessionSchema, quote: v.optional(OnrampQuoteSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessionsChallenges: t.procedure
    .input(
      v.intersect([
        OnrampSessionRequestSchema,
        v.pipe(
          v.looseObject({}),
          v.check((input) => ['redirectUrl'].every((key) => key in input)),
        ),
      ]),
    )
    .output(OnrampMobileChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessions: t.procedure
    .input(CreateOnrampMobileSessionRequestSchema)
    .output(v.object({ session: OnrampSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationChallenges: t.procedure
    .output(IosAttestationChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationRegistrations: t.procedure
    .input(IosAttestationRegistrationRequestSchema)
    .output(IosAttestationRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimits: t.procedure
    .input(
      v.object({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: v.pipe(
          v.string(),
          v.description(
            'The user identifier value. For `phone_number` type, this must be in E.164 format.',
          ),
          v.metadata({ examples: ['+12055555555'] }),
        ),
        userIdType: OnrampUserIdTypeSchema,
      }),
    )
    .output(
      v.object({
        limits: v.pipe(
          v.array(OnrampUserLimitSchema),
          v.description('The list of limits applicable to the user.'),
        ),
        limitUpgradeOptions: v.optional(
          v.pipe(
            v.array(OnrampLimitUpgradeOptionSchema),
            v.description(
              "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimitsUpgrade: t.procedure
    .input(OnrampLimitUpgradeRequestSchema)
    .output(OnrampLimitUpgradeEmbeddedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethods: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 20),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({
          paymentMethods: v.pipe(
            v.array(PaymentMethodsPaymentMethodSchema),
            v.description('The list of payment methods.'),
          ),
        }),
        ListResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ paymentMethodId: PaymentMethodIdSchema }))
    .output(PaymentMethodsPaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
