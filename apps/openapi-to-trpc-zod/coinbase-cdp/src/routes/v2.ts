import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        owner: z
          .array(
            z
              .string()
              .regex(
                /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
              )
              .meta({
                description:
                  'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
              }),
          )
          .exactOptional(),
        type: AccountTypeSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          accounts: z.array(AccountSchema).meta({ description: 'The list of accounts.' }),
        }),
        ListResponseSchema,
      ),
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
    .input(z.object({ accountId: AccountIdSchema }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdPolicy: t.procedure
    .input(z.object({ accountId: AccountIdSchema }))
    .output(AppliedAccountPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsAccountIdPolicy: t.procedure
    .input(z.object({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema }))
    .output(AccountPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AccountsAccountIdPolicy: t.procedure
    .input(z.object({ accountId: AccountIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalances: t.procedure
    .input(
      z.object({
        accountId: AccountIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(BalancesSchema, ListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalancesAsset: t.procedure
    .input(z.object({ accountId: AccountIdSchema, asset: AssetSchema }))
    .output(BalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          customers: z.array(CustomerSchema).meta({ description: 'The list of customers.' }),
        }),
        ListResponseSchema,
      ),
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
      z.object({
        customerType: CustomerTypeSchema,
        capabilities: z.array(CapabilityNameSchema).min(1),
        countryCode: CountryCodeSchema.exactOptional(),
        citizenship: CountryCodeSchema.exactOptional(),
      }),
    )
    .output(RequirementsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(z.object({ customerId: CustomerIdSchema }))
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(z.object({ customerId: CustomerIdSchema, body: UpdateCustomerRequestSchema }))
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(z.object({ customerId: CustomerIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinations: t.procedure
    .input(
      z.object({
        accountId: AccountIdSchema.exactOptional(),
        address: z
          .string()
          .meta({
            description:
              'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
          })
          .exactOptional(),
        type: DepositDestinationTypeSchema.exactOptional(),
        network: z
          .string()
          .meta({
            description:
              'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
          })
          .exactOptional(),
        status: DepositDestinationStatusSchema.exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          depositDestinations: z
            .array(DepositDestinationSchema)
            .meta({ description: 'The list of deposit destinations.' }),
        }),
        ListResponseSchema,
      ),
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
    .input(z.object({ depositDestinationId: DepositDestinationIdSchema }))
    .output(DepositDestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Transfers: t.procedure
    .input(
      z.object({
        status: TransferStatusSchema.exactOptional(),
        accountId: AccountIdSchema.exactOptional(),
        sourceAccountId: AccountIdSchema.exactOptional(),
        targetAccountId: AccountIdSchema.exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sourceAsset: z.string().exactOptional(),
        targetAsset: z.string().exactOptional(),
        sourceAddress: BlockchainAddressSchema.exactOptional(),
        targetAddress: BlockchainAddressSchema.exactOptional(),
        targetEmail: EmailSchema.exactOptional(),
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          transfers: z.array(TransferSchema).meta({ description: 'The list of transfers.' }),
        }),
        ListResponseSchema,
      ),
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
      z.object({
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .meta({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
      }),
    )
    .output(TransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdExecute: t.procedure
    .input(z.object({ transferId: z.string().regex(/^transfer_[a-f0-9\-]{36}$/) }))
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdTravelRule: t.procedure
    .input(
      z.object({
        transferId: z
          .string()
          .regex(/^transfer_[a-f0-9\-]{36}$/)
          .meta({ examples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'] }),
        isSelf: z
          .boolean()
          .meta({
            description:
              'Indicates whether the user attests that the originating wallet belongs to them.',
            examples: [false],
          })
          .exactOptional(),
        isIntermediary: IsIntermediarySchema.exactOptional(),
        attestVerifiedWalletOwnership: z
          .boolean()
          .meta({
            description:
              "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
            examples: [true],
          })
          .exactOptional(),
        originator: DepositTravelRuleOriginatorSchema.meta({
          description: 'Originator information for the travel rule submission.',
        }).exactOptional(),
        beneficiary: DepositTravelRuleBeneficiarySchema.meta({
          description: 'Beneficiary information for the travel rule submission.',
        }).exactOptional(),
      }),
    )
    .output(DepositTravelRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessions: t.procedure
    .input(
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            paymentSessions: z
              .array(PaymentSessionSchema)
              .meta({ description: 'The list of payment sessions.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    .input(z.object({ paymentSessionId: PaymentSessionIdSchema }))
    .output(PaymentSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCancel: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        cancellationReason: z
          .string()
          .meta({
            description: 'The reason for cancelling the payment session.',
            examples: ['Customer requested cancellation.'],
          })
          .exactOptional(),
      }),
    )
    .output(PaymentSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        addresses: z
          .array(BlockchainAddressSchema)
          .min(1)
          .max(5)
          .refine((val) => new Set(val).size === val.length),
        network: PaymentSourceNetworkSchema.exactOptional(),
        asset: AssetSchema.exactOptional(),
      }),
    )
    .output(WalletAuthorizationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        optionId: z
          .string()
          .meta({
            description:
              'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
            examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
        signedPayloads: z
          .array(OnchainSignedPayloadSchema)
          .meta({
            description:
              'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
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
        metadata: MetadataSchema.exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-authorization-abc123'],
        }).exactOptional(),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402: t.procedure
    .input(z.object({ paymentSessionId: PaymentSessionIdSchema }))
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        metadata: MetadataSchema.exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-authorization-abc123'],
        }).exactOptional(),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        mandateId: MandateIdSchema.meta({
          description:
            'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
          examples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
        }),
        metadata: MetadataSchema.exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-authorization-abc123'],
        }).exactOptional(),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizations: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            authorizations: z
              .array(AuthorizationSchema)
              .meta({ description: 'The list of authorizations.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId: t.procedure
    .input(
      z.object({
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
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            captures: z.array(CaptureSchema).meta({ description: 'The list of captures.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
            examples: ['1.00'],
          })
          .exactOptional(),
        finalCapture: z
          .boolean()
          .meta({
            description:
              'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
            examples: [true],
          }),
        metadata: MetadataSchema.exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-capture-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureId: t.procedure
    .input(z.object({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({ voids: z.array(VoidSchema).meta({ description: 'The list of voids.' }) }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        metadata: MetadataSchema.exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-void-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
      }),
    )
    .output(VoidSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoidsVoidId: t.procedure
    .input(z.object({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }))
    .output(VoidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            refunds: z.array(RefundSchema).meta({ description: 'The list of refunds.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      z.object({
        paymentSessionId: PaymentSessionIdSchema,
        source: RefundSourceSchema.meta({
          description:
            'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
          examples: [{ accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' }],
        }),
        amount: z
          .string()
          .meta({
            description:
              "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
            examples: ['0.50'],
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description: 'The reason for the refund.',
            examples: ['Customer returned the item.'],
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        externalReferenceId: ExternalReferenceIdSchema.meta({
          description:
            "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
          examples: ['merchant-refund-abc123'],
        }).exactOptional(),
        customerDisplay: OperationCustomerDisplaySchema.meta({
          description:
            "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
          examples: [{ referenceCode: 'REF-ABC123' }],
        }).exactOptional(),
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefundsRefundId: t.procedure
    .input(z.object({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }))
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Mandates: t.procedure
    .input(
      z.object({
        address: BlockchainAddressSchema.exactOptional(),
        network: PaymentSourceNetworkSchema.exactOptional(),
        status: MandateStatusSchema.exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            mandates: z.array(MandateSchema).meta({ description: 'The list of mandates.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    .input(z.object({ mandateId: MandateIdSchema }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdCancel: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        reason: z
          .string()
          .meta({
            description: 'An optional human-readable reason for canceling the mandate.',
            examples: ['Customer canceled their subscription.'],
          })
          .exactOptional(),
      }),
    )
    .output(MandateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocations: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            revocations: z
              .array(RevocationSchema)
              .meta({ description: 'The list of revocations for the mandate, most recent first.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsRevocationId: t.procedure
    .input(z.object({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }))
    .output(RevocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdRevocationsWallet: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        optionId: z
          .string()
          .meta({
            description:
              'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
            examples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
          }),
        signedPayloads: z
          .array(OnchainSignedPayloadSchema)
          .meta({
            description:
              'The processed payloads from the customer, corresponding to the payloads in the selected option.',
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
        reason: z
          .string()
          .meta({
            description: 'An optional human-readable reason for revoking the spending allowance.',
            examples: ['Customer requested that the allowance be removed.'],
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(RevocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsWalletOptions: t.procedure
    .input(z.object({ mandateId: MandateIdSchema }))
    .output(WalletMandateRevocationOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovals: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            approvals: z
              .array(ApprovalSchema)
              .meta({ description: 'The list of approvals for the mandate, most recent first.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsApprovalId: t.procedure
    .input(z.object({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }))
    .output(ApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdApprovalsWallet: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        optionId: z
          .string()
          .meta({
            description:
              'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
            examples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
        signedPayloads: z
          .array(OnchainSignedPayloadSchema)
          .meta({
            description:
              'The processed payloads from the customer, corresponding to the payloads in the selected option.',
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
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(ApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsWalletOptions: t.procedure
    .input(
      z.object({
        mandateId: MandateIdSchema,
        addresses: z
          .array(BlockchainAddressSchema)
          .min(1)
          .max(5)
          .refine((val) => new Set(val).size === val.length),
        network: PaymentSourceNetworkSchema.exactOptional(),
        asset: AssetSchema.exactOptional(),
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
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        status: PaymentActionStatusSchema.exactOptional(),
        sourceAccountId: z.string().exactOptional(),
        externalReferenceId: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            disbursements: z
              .array(DisbursementSchema)
              .meta({ description: 'The list of disbursements.' }),
          }),
          ListResponseSchema,
        )
        .meta({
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
    .input(z.object({ disbursementId: DisbursementIdSchema }))
    .output(DisbursementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsers: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(100).default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        sort: z.array(z.enum(['createdAt=asc', 'createdAt=desc'])).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          endUsers: z.array(EndUserSchema).meta({ description: 'The list of end users.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsers: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        authenticationMethods: AuthenticationMethodsSchema,
        evmAccount: z
          .object({
            createSmartAccount: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
                examples: [true],
              })
              .exactOptional(),
            enableSpendPermissions: z
              .boolean()
              .meta({
                description: 'If true, enables spend permissions for the EVM smart account.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configuration for creating an EVM account for the end user.' })
          .exactOptional(),
        solanaAccount: z
          .object({
            createSmartAccount: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Only false is a valid option since currently smart accounts on Solana are not supported.',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configuration for creating a Solana account for the end user.' })
          .exactOptional(),
      }),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersAuthValidateToken: t.procedure
    .input(
      z
        .object({
          accessToken: z
            .string()
            .meta({
              description: 'The access token in JWT format to verify.',
              examples: [
                'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
              ],
            }),
        })
        .meta({
          description: "The request body for a developer to verify an end user's access token.",
        }),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersUserId: t.procedure
    .input(z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/) }))
    .output(EndUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersLookup: t.procedure
    .input(
      z.object({
        email: EmailSchema.exactOptional(),
        oauthProvider: OAuth2ProviderTypeSchema.exactOptional(),
        oauthSubject: z.string().exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        siweAddress: BlockchainAddressSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        endUsers: z
          .array(EndUserSchema)
          .meta({ description: 'The list of end users matching the lookup.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvm: t.procedure
    .input(z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/), body: z.object({}) }))
    .output(z.object({ evmAccount: EndUserEvmAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvmSmartAccount: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        enableSpendPermissions: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, enables spend permissions for the EVM smart account.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ evmSmartAccount: EndUserEvmSmartAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdSolana: t.procedure
    .input(z.object({ userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/), body: z.object({}) }))
    .output(z.object({ solanaAccount: EndUserSolanaAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersImport: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        authenticationMethods: AuthenticationMethodsSchema,
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        keyType: z
          .enum(['evm', 'solana'])
          .meta({
            description:
              'The type of key being imported. Determines what type of account will be associated for the end user.',
            examples: ['evm'],
          }),
      }),
    )
    .output(EndUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProducts: t.procedure
    .input(
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        network: BorrowProductNetworkSchema.exactOptional(),
        protocol: BorrowProductProtocolSchema.exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            borrowProducts: z
              .array(BorrowProductSchema)
              .meta({
                description:
                  'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
              }),
          })
          .meta({ description: 'Response containing a list of borrow products.' }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId: t.procedure
    .input(
      z.object({
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        borrowProductId: BorrowProductIdSchema,
      }),
    )
    .output(BorrowProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        transaction: z
          .string()
          .meta({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signedTransaction: z
          .string()
          .meta({
            description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        network: z
          .enum([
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
          ])
          .meta({
            description: 'The network to send the transaction to.',
            examples: ['base-sepolia'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    )
    .output(
      z.object({
        transactionHash: z
          .string()
          .meta({
            description: 'The hash of the transaction, as a 0x-prefixed hex string.',
            examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        to: BlockchainAddressSchema.meta({
          description: 'The 0x-prefixed address of the recipient.',
          examples: ['0x1234567890123456789012345678901234567890'],
        }),
        amount: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            examples: ['1.50'],
          }),
        network: z
          .enum([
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
          ])
          .meta({ description: 'The EVM network to send USDC on.', examples: ['base-sepolia'] }),
        useCdpPaymaster: z
          .boolean()
          .meta({
            description:
              'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
            examples: [true],
          })
          .exactOptional(),
        paymasterUrl: UrlSchema.meta({
          description:
            "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        transactionHash: z
          .string()
          .nullable()
          .meta({
            description:
              'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
            examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
          })
          .exactOptional(),
        userOpHash: z
          .string()
          .nullable()
          .meta({
            description:
              'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        vaultIds: z
          .array(VaultIdSchema)
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            lendPositions: z
              .array(LendPositionSchema)
              .meta({
                description:
                  'The lend positions on this page. Empty when no matching positions remain.',
              }),
          })
          .meta({ description: "The account's non-zero lend positions in project-owned vaults." }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        body: EoaVaultDepositRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        body: EoaVaultWithdrawRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        message: z
          .string()
          .meta({ description: 'The message to sign.', examples: ['Hello, world!'] }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the message, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        typedData: EIP712MessageSchema,
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the typed data, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date until which the delegation is valid.',
            examples: ['2026-02-03T10:35:00Z'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date until which the delegation is valid.',
            examples: ['2026-02-03T10:35:00Z'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date until which the delegation is valid.',
            examples: ['2026-02-03T10:35:00Z'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
      }),
    )
    .output(
      z.object({
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date until which the delegation is valid.',
            examples: ['2026-02-03T10:35:00Z'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description: 'The 0x-prefixed address of the EVM account to delegate.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: z
          .boolean()
          .meta({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        delegationOperationId: z
          .uuid()
          .meta({
            description:
              'The unique identifier for the delegation operation. Use this to poll the operation status.',
            examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        network: EvmUserOperationNetworkSchema,
        calls: z
          .array(EvmCallSchema)
          .meta({ description: 'The list of calls to make from the Smart Account.' }),
        useCdpPaymaster: z
          .boolean()
          .meta({
            description: 'Whether to use the CDP Paymaster for the user operation.',
            examples: [true],
          }),
        paymasterUrl: UrlSchema.meta({
          description:
            'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        dataSuffix: z
          .string()
          .regex(/^0x[0-9a-fA-F]+$/)
          .meta({
            description:
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            borrowPositions: z
              .array(BorrowPositionSchema)
              .meta({ description: 'The borrow positions held by the smart account.' }),
          })
          .meta({ description: 'Response containing a list of borrow positions.' }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        borrowProductId: BorrowProductIdSchema,
        collateralAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
          examples: ['1'],
        }),
        loanAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
          examples: ['100'],
        }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        useCdpPaymaster: z
          .boolean()
          .meta({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            examples: [false],
          }),
        paymasterUrl: UrlSchema.meta({
          description:
            'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.meta({
          description:
            'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        }).exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        borrowProductId: BorrowProductIdSchema,
        addCollateralAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
          examples: ['1'],
        }).exactOptional(),
        removeCollateralAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
          examples: ['1'],
        }).exactOptional(),
        repayLoanAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
          examples: ['100'],
        }).exactOptional(),
        borrowLoanAmount: PositiveDecimalSchema.meta({
          description:
            'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
          examples: ['100'],
        }).exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        useCdpPaymaster: z
          .boolean()
          .meta({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            examples: [false],
          }),
        paymasterUrl: UrlSchema.meta({
          description:
            'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.meta({
          description:
            'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        }).exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        borrowProductId: BorrowProductIdSchema,
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        useCdpPaymaster: z
          .boolean()
          .meta({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            examples: [false],
          }),
        paymasterUrl: UrlSchema.meta({
          description:
            'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.meta({
          description:
            'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
        }).exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        body: SmartAccountVaultDepositRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        body: SmartAccountVaultWithdrawRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        message: z
          .string()
          .meta({
            description: 'The base64 encoded arbitrary message to sign.',
            examples: ['SGVsbG8sIHdvcmxk'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the message, as a base58 encoded string.',
            examples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description: 'The base64 encoded transaction to sign.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signedTransaction: z
          .string()
          .meta({
            description: 'The base64 encoded signed transaction.',
            examples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        paymentRequired: X402PaymentRequiredSchema.meta({
          description:
            'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
        }),
        acceptsIndex: z
          .int()
          .min(0)
          .meta({
            description:
              'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
            examples: [0],
          }),
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              "The base58 encoded address of the end user's Solana account to sign with.",
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        paymentPayload: X402PaymentPayloadSchema.meta({
          description:
            'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({ examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'] }),
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description: 'The Solana network to send the transaction to.',
            examples: ['solana-devnet'],
          }),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        transactionSignature: z
          .string()
          .meta({
            description: 'The base58 encoded transaction signature.',
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset: t.procedure
    .input(
      z.object({
        userId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/),
        address: BlockchainAddressSchema,
        asset: AssetSchema,
        projectID: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ examples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] })
          .exactOptional(),
        to: BlockchainAddressSchema.meta({
          description: 'The base58 encoded address of the recipient.',
          examples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'],
        }),
        amount: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            examples: ['1.50'],
          }),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description: 'The Solana network to send USDC on.',
            examples: ['solana-devnet'],
          }),
        createRecipientAta: z
          .boolean()
          .meta({
            description:
              "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
            examples: [true],
          })
          .exactOptional(),
        walletSecretId: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,100}$/)
          .meta({
            description:
              'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            examples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          })
          .exactOptional(),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        transactionSignature: z
          .string()
          .meta({
            description: 'The base58 encoded transaction signature.',
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccounts: t.procedure
    .input(
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          accounts: z.array(EvmAccountSchema).meta({ description: 'The list of EVM accounts.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccounts: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsAddress: t.procedure
    .input(z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmAccountsAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .meta({
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsByNameName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(EvmAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSendTransaction: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: z
          .enum([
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
          ])
          .meta({
            description: 'The network to send the transaction to.',
            examples: ['base-sepolia'],
          }),
        transaction: z
          .string()
          .meta({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    )
    .output(
      z.object({
        transactionHash: z
          .string()
          .meta({
            description: 'The hash of the transaction, as a 0x-prefixed hex string.',
            examples: ['0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTransaction: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        transaction: z
          .string()
          .meta({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            examples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
      }),
    )
    .output(
      z.object({
        signedTransaction: z
          .string()
          .meta({
            description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSign: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        hash: z
          .string()
          .meta({
            description: 'The arbitrary 32 byte hash to sign.',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the hash, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignMessage: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        message: z
          .string()
          .meta({ description: 'The message to sign.', examples: ['Hello, world!'] }),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the message, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTypedData: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        domain: EIP712DomainSchema,
        types: EIP712TypesSchema,
        primaryType: z
          .string()
          .meta({
            description:
              'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
            examples: ['PermitTransferFrom'],
          }),
        message: z
          .object({})
          .meta({
            description:
              'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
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
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the typed data, as a 0x-prefixed hex string.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressEip7702Delegation: t.procedure
    .input(
      z.object({
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({ examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'] }),
        network: EvmEip7702DelegationNetworkSchema,
        enableSpendPermissions: z
          .boolean()
          .meta({
            description:
              'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        delegationOperationId: z
          .uuid()
          .meta({
            description:
              'The unique identifier for the delegation operation. Use this to poll the operation status.',
            examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmEip7702DelegationOperationsDelegationOperationId: t.procedure
    .input(z.object({ delegationOperationId: z.uuid().regex(/^[a-f0-9\-]{36}$/) }))
    .output(EvmEip7702DelegationOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccounts: t.procedure
    .input(
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          accounts: z
            .array(EvmSmartAccountSchema)
            .meta({ description: 'The list of Smart Accounts.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccounts: t.procedure
    .input(
      z.object({
        owners: z
          .array(z.string().regex(/^0x[0-9a-fA-F]{40}$/))
          .meta({
            description:
              'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
            examples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-smart-wallet'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsByNameName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsImport: t.procedure
    .input(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressExport: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .output(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsExportByNameName: t.procedure
    .input(
      z.object({
        name: z.string(),
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .output(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddress: t.procedure
    .input(z.object({ address: z.string().regex(/^0x[0-9a-fA-F]{40}$/) }))
    .output(EvmSmartAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmSmartAccountsAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
            examples: ['my-smart-account'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmSmartAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperations: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: EvmUserOperationNetworkSchema,
        calls: z
          .array(EvmCallSchema)
          .meta({ description: 'The list of calls to make from the Smart Account.' }),
        paymasterUrl: UrlSchema.meta({
          description: 'The URL of the paymaster to use for the user operation.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
        dataSuffix: z
          .string()
          .regex(/^0x[0-9a-fA-F]+$/)
          .meta({
            description:
              'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
            examples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
          })
          .exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: EvmUserOperationNetworkSchema,
        calls: z
          .array(EvmCallSchema)
          .meta({ description: 'The list of calls to make from the Smart Account.' }),
        paymasterUrl: UrlSchema.meta({
          description: 'The URL of the paymaster to use for the user operation.',
          examples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
        }).exactOptional(),
        paymasterContext: PaymasterContextSchema.exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
      }),
    )
    .output(EvmUserOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        userOpHash: z.string().regex(/^0x[0-9a-fA-F]{64}$/),
        signature: z
          .string()
          .meta({
            description:
              'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
            examples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissions: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        spender: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
            examples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
          }),
        token: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
            examples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
          }),
        allowance: z
          .string()
          .meta({
            description:
              'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
            examples: ['1000000000000000000'],
          }),
        period: z
          .string()
          .meta({
            description:
              'Time duration for resetting used allowance on a recurring basis (seconds).',
            examples: ['86400'],
          }),
        start: z
          .string()
          .meta({
            description: 'The start time for this spend permission, in Unix seconds.',
            examples: ['0'],
          }),
        end: z
          .string()
          .meta({
            description: 'The expiration time for this spend permission, in Unix seconds.',
            examples: ['281474976710655'],
          }),
        salt: z
          .string()
          .meta({
            description:
              'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
            examples: [
              '95959551014433038874972658238091428449162862973207257628575040053304171156143',
            ],
          })
          .exactOptional(),
        extraData: z
          .string()
          .meta({ description: 'Arbitrary data to include in the permission.', examples: ['0x'] })
          .exactOptional(),
        paymasterUrl: UrlSchema.meta({
          description: 'The paymaster URL of the spend permission.',
          examples: ['https://paymaster.cdp.coinbase.com'],
        }).exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressSpendPermissionsList: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          spendPermissions: z
            .array(SpendPermissionResponseObjectSchema)
            .meta({ description: 'The spend permissions for the smart account.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissionsRevoke: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: SpendPermissionNetworkSchema,
        permissionHash: z
          .string()
          .meta({
            description: 'The hash of the spend permission to revoke.',
            examples: ['0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'],
          }),
        paymasterUrl: UrlSchema.meta({
          description: 'The paymaster URL of the spend permission.',
          examples: ['https://paymaster.cdp.coinbase.com'],
        }).exactOptional(),
      }),
    )
    .output(EvmUserOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaults: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(1000).default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            vaults: z
              .array(VaultSchema)
              .meta({ description: 'The list of vaults created by the project.' }),
          })
          .meta({ description: 'Response containing a list of vaults.' }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaultsVaultId: t.procedure
    .input(z.object({ vaultId: VaultIdSchema }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendPositions: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        vaultIds: z
          .array(VaultIdSchema)
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z
          .object({
            lendPositions: z
              .array(LendPositionSchema)
              .meta({
                description:
                  'The lend positions on this page. Empty when no matching positions remain.',
              }),
          })
          .meta({
            description:
              'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
          }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendRedeemFees: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: EoaVaultRedeemFeesRequestSchema,
      }),
    )
    .output(EoaVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendRedeemFees: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: SmartAccountVaultRedeemFeesRequestSchema,
      }),
    )
    .output(SmartAccountVaultRedeemFeesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendDeposit: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: DepositToVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: DepositToVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendWithdraw: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: WithdrawFromVaultWithEvmAccountRequestSchema,
      }),
    )
    .output(EoaVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        body: WithdrawFromVaultWithEvmSmartAccountRequestSchema,
      }),
    )
    .output(SmartAccountVaultWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSwapsQuote: t.procedure
    .input(
      z.object({
        network: EvmSwapsNetworkSchema,
        toToken: ToTokenSchema,
        fromToken: FromTokenSchema,
        fromAmount: FromAmountSchema,
        taker: TakerSchema,
        signerAddress: SignerAddressSchema.exactOptional(),
        gasPrice: GasPriceSchema.exactOptional(),
        slippageBps: SlippageBpsSchema.exactOptional(),
      }),
    )
    .output(GetSwapPriceResponseWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSwaps: t.procedure
    .input(
      z.object({
        network: EvmSwapsNetworkSchema,
        toToken: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description: 'The 0x-prefixed contract address of the token to receive.',
            examples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
          }),
        fromToken: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description: 'The 0x-prefixed contract address of the token to send.',
            examples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
          }),
        fromAmount: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description:
              'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
            examples: ['1000000000000000000'],
          }),
        taker: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
            examples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
          }),
        signerAddress: z
          .string()
          .regex(/^0x[a-fA-F0-9]{40}$/)
          .meta({
            description:
              'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
            examples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
          })
          .exactOptional(),
        gasPrice: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description:
              'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
            examples: ['1000000000'],
          })
          .exactOptional(),
        slippageBps: z
          .int()
          .min(0)
          .max(10000)
          .default(100)
          .meta({
            description:
              'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
            examples: [100],
          })
          .exactOptional(),
      }),
    )
    .output(CreateSwapQuoteResponseWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmTokenBalancesNetworkAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          balances: z.array(TokenBalanceSchema).meta({
            description: 'The list of EVM token balances.',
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
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmFaucet: t.procedure
    .input(
      z.object({
        network: z
          .enum(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi'])
          .meta({ description: 'The network to request funds from.', examples: ['base-sepolia'] }),
        address: z
          .string()
          .regex(/^0x[0-9a-fA-F]{40}$/)
          .meta({
            description:
              'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        token: z
          .enum(['eth', 'usdc', 'eurc', 'cbbtc'])
          .meta({ description: 'The token to request funds for.', examples: ['eth'] }),
      }),
    )
    .output(
      z.object({
        transactionHash: z
          .string()
          .meta({
            description:
              'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
            examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePolicies: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['project', 'account']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          policies: z.array(PolicySchema).meta({ description: 'The list of policies.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePolicies: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        scope: z
          .enum(['project', 'account'])
          .meta({ description: 'The scope of the policy.', examples: ['project'] }),
        description: z
          .string()
          .regex(/^[A-Za-z0-9 ,.]{1,50}$/)
          .meta({
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          })
          .exactOptional(),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEngineSimulate: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        body: SimulatePoliciesRequestSchema,
      }),
    )
    .output(PolicySimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        description: z
          .string()
          .regex(/^[A-Za-z0-9 ,.]{1,50}$/)
          .meta({
            description:
              'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
            examples: ['Default policy'],
          })
          .exactOptional(),
        rules: PolicyRulesSchema,
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdPause: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        resumeAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
            examples: ['2026-09-30T12:00:00Z'],
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdResume: t.procedure
    .input(
      z.object({
        groupType: PolicyGroupTypeSchema.exactOptional(),
        policyId: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccounts: t.procedure
    .input(
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          accounts: z
            .array(SolanaAccountSchema)
            .meta({ description: 'The list of Solana accounts.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccounts: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description: 'The ID of the account-level policy to apply to the account.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsAddress: t.procedure
    .input(z.object({ address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/) }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SolanaAccountsAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
            examples: ['my-wallet'],
          })
          .exactOptional(),
        accountPolicy: z
          .string()
          .regex(
            /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
          )
          .meta({
            description:
              'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
            examples: ['123e4567-e89b-12d3-a456-426614174000'],
          })
          .exactOptional(),
      }),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsByNameName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(SolanaAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsImport: t.procedure
    .input(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        name: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/)
          .meta({
            description:
              "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
            examples: ['my-solana-wallet'],
          })
          .exactOptional(),
      }),
    )
    .output(SolanaAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressExport: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .output(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsExportByNameName: t.procedure
    .input(
      z.object({
        name: z.string(),
        exportEncryptionKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .output(
      z.object({
        encryptedPrivateKey: z
          .string()
          .meta({
            description:
              'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            examples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignTransaction: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description:
              'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
            examples: ['solana-devnet'],
          })
          .exactOptional(),
        transaction: z
          .string()
          .meta({
            description: 'The base64 encoded transaction to sign.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
      }),
    )
    .output(
      z.object({
        signedTransaction: z
          .string()
          .meta({
            description: 'The base64 encoded signed transaction.',
            examples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignMessage: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        message: z
          .string()
          .meta({ description: 'The arbitrary message to sign.', examples: ['Hello, world!'] }),
        encoding: z
          .enum(['utf8', 'base64'])
          .meta({
            description:
              'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
            examples: ['utf8'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        signature: z
          .string()
          .meta({
            description: 'The signature of the message, as a base58 encoded string.',
            examples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsSendTransaction: t.procedure
    .input(
      z.object({
        network: z
          .enum(['solana', 'solana-devnet'])
          .meta({
            description: 'The Solana network to send the transaction to.',
            examples: ['solana-devnet'],
          }),
        transaction: z
          .string()
          .meta({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            examples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        useCdpSponsor: z
          .boolean()
          .meta({
            description:
              'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        transactionSignature: z
          .string()
          .meta({
            description: 'The base58 encoded transaction signature.',
            examples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaFaucet: t.procedure
    .input(
      z.object({
        address: z
          .string()
          .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)
          .meta({
            description: 'The address to request funds to, which is a base58-encoded string.',
            examples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
        token: z
          .enum(['sol', 'usdc', 'cbtusd'])
          .meta({ description: 'The token to request funds for.', examples: ['sol'] }),
      }),
    )
    .output(
      z.object({
        transactionSignature: z
          .string()
          .meta({
            description: 'The signature identifying the transaction that requested the funds.',
            examples: [
              '4dje1d24iG2FfxwxTJJt8VSTtYXNc6AAuJwngtL97TJSqqPD3pgRZ7uh4szoU6WDrKyFTBgaswkDrCr7BqWjQqqK',
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaTokenBalancesNetworkAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
        network: ListSolanaTokenBalancesNetworkSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          balances: z.array(SolanaTokenBalanceSchema).meta({
            description: 'The list of Solana token balances.',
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
        }),
        ListResponseSchema,
      ),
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
      z
        .string()
        .meta({
          description: 'The ANTLR4 grammar for the SQL API.',
          examples: ['grammar SqlQuery; query: cteClause? unionStatement SEMICOLON? EOF;'],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQuerySchema: t.procedure
    .input(
      z.object({
        database: z
          .enum(['base', 'base_sepolia', 'solana', 'hyperevm'])
          .default('base')
          .exactOptional(),
        table: z.string().exactOptional(),
      }),
    )
    .output(OnchainDataSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenOwnershipNetworkAddress: t.procedure
    .input(
      z.object({
        network: z.enum(['base', 'base-sepolia']),
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
      }),
    )
    .output(AccountTokenAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenBalancesNetworkAddress: t.procedure
    .input(
      z.object({
        address: z.string().regex(/^0x[0-9a-fA-F]{40}$/),
        network: ListEvmTokenBalancesNetworkSchema,
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          balances: z.array(TokenBalanceSchema).meta({
            description: 'The list of EVM token balances.',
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
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptions: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(100).default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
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
    .input(z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) }))
    .output(WebhookSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        description: WebhookDescriptionSchema.exactOptional(),
        eventTypes: z
          .array(EventTypeSchema)
          .meta({
            description:
              'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
            examples: [['onchain.activity.detected']],
          }),
        isEnabled: z
          .boolean()
          .meta({ description: 'Whether the subscription is enabled.', examples: [false] }),
        target: WebhookTargetSchema,
        metadata: WebhookMetadataSchema.exactOptional(),
        labels: WebhookRequestLabelsSchema.meta({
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
        }).exactOptional(),
      }),
    )
    .output(WebhookSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdEvents: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        eventId: z.uuid().exactOptional(),
        minCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        maxCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        eventTypeNames: z.string().exactOptional(),
      }),
    )
    .output(WebhookEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatches: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        pageSize: z.int().min(1).max(1000).default(50).exactOptional(),
        pageToken: z.string().exactOptional(),
        eventId: z
          .uuid()
          .regex(/^[a-f0-9\-]{36}$/)
          .exactOptional(),
        minCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        maxCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        eventTypes: z.string().exactOptional(),
        status: WebhookMatchStatusSchema.exactOptional(),
      }),
    )
    .output(WebhookMatchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        matchId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
      }),
    )
    .output(WebhookMatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries: t.procedure
    .input(
      z.object({
        subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/),
        pageSize: z.int().min(1).max(1000).default(50).exactOptional(),
        pageToken: z.string().exactOptional(),
        matchId: z
          .uuid()
          .regex(/^[a-f0-9\-]{36}$/)
          .exactOptional(),
      }),
    )
    .output(WebhookDeliveryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId: t.procedure
    .input(z.object({ subscriptionId: z.uuid().regex(/^[a-f0-9\-]{36}$/), deliveryId: z.string() }))
    .output(WebhookDeliveryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Verify: t.procedure
    .input(
      z.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      z.object({
        isValid: z
          .boolean()
          .meta({ description: 'Indicates whether the payment is valid.', examples: [false] }),
        invalidReason: X402VerifyInvalidReasonSchema.exactOptional(),
        invalidMessage: z
          .string()
          .meta({
            description: 'The message describing the invalid reason.',
            examples: ['Insufficient funds'],
          })
          .exactOptional(),
        payer: BlockchainAddressSchema.meta({
          description:
            'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        extra: z
          .any()
          .meta({
            description: 'Optional scheme-specific verify metadata returned by the facilitator.',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Settle: t.procedure
    .input(
      z.object({
        x402Version: X402VersionSchema,
        paymentPayload: X402PaymentPayloadSchema,
        paymentRequirements: X402PaymentRequirementsSchema,
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({
            description: 'Indicates whether the payment settlement is successful.',
            examples: [false],
          }),
        errorReason: X402SettleErrorReasonSchema.exactOptional(),
        errorMessage: z
          .string()
          .meta({
            description: 'The message describing the error reason.',
            examples: ['Insufficient funds'],
          })
          .exactOptional(),
        payer: BlockchainAddressSchema.meta({
          description:
            'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }),
        transaction: z
          .string()
          .regex(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/)
          .meta({
            description:
              'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
            examples: ['0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9'],
          }),
        network: z
          .string()
          .meta({ description: 'The network where the settlement occurred.', examples: ['base'] }),
        amount: z
          .string()
          .meta({
            description: 'The amount that was settled, in atomic units.',
            examples: ['1000000'],
          })
          .exactOptional(),
        extra: z
          .any()
          .meta({
            description: 'Optional scheme-specific success metadata returned by the facilitator.',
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
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402Supported: t.procedure
    .output(
      z.object({
        kinds: z.array(X402SupportedPaymentKindSchema).meta({
          description: 'The list of supported payment kinds.',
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
        extensions: z
          .array(z.string())
          .meta({
            description: 'The list of supported x402 extensions.',
            examples: [['bazaar', 'builder-code', 'eip2612GasSponsoring']],
          }),
        signers: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryResources: t.procedure
    .input(
      z.object({
        type: z
          .string()
          .meta({ examples: ['http'] })
          .exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(X402DiscoveryResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryMerchant: t.procedure
    .input(
      z.object({
        payTo: BlockchainAddressSchema,
        limit: z.int().default(20).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(X402DiscoveryMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoverySearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .max(400)
          .meta({ examples: ['weather forecast'] })
          .exactOptional(),
        network: z
          .string()
          .meta({ examples: ['eip155:8453'] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'] })
          .exactOptional(),
        scheme: z
          .string()
          .meta({ examples: ['exact'] })
          .exactOptional(),
        payTo: BlockchainAddressSchema.meta({
          examples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
        }).exactOptional(),
        urlSubstring: z
          .string()
          .min(3)
          .max(2048)
          .meta({ examples: ['api.example.com'] })
          .exactOptional(),
        maxUsdPrice: z
          .string()
          .meta({ examples: ['1.00'] })
          .exactOptional(),
        extensions: z
          .array(z.string())
          .meta({ examples: [['bazaar']] })
          .exactOptional(),
        tags: z
          .array(z.string())
          .max(5)
          .meta({ examples: [['weather', 'data']] })
          .exactOptional(),
        bundleSlugs: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
              .max(64),
          )
          .max(5)
          .meta({ examples: [['defi-trading', 'onchain-data']] })
          .exactOptional(),
        curatedOnly: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        limit: z.int().min(1).max(20).default(20).exactOptional(),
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
      z.object({
        bundleSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
          .max(64)
          .meta({ examples: ['defi-trading'] }),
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
      z.object({
        verificationId: OnrampVerificationIdSchema,
        otpCode: z
          .string()
          .regex(/^\d{6}$/)
          .meta({ description: 'The 6-digit OTP code the user received.', examples: ['123456'] }),
      }),
    )
    .output(OnrampVerificationConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampOrders: t.procedure
    .input(
      z.object({
        agreementAcceptedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
            examples: ['2025-04-24T00:00:00Z'],
          })
          .exactOptional(),
        destinationAddress: BlockchainAddressSchema.meta({
          description: 'The address the purchased crypto will be sent to.',
        }),
        destinationNetwork: z
          .string()
          .meta({
            description:
              "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
            examples: ['base'],
          }),
        email: z
          .string()
          .meta({
            description:
              'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
            examples: ['test@example.com'],
          })
          .exactOptional(),
        isQuote: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, this API will return a quote without creating any transaction.',
          })
          .exactOptional(),
        partnerOrderRef: z
          .string()
          .meta({ description: 'Optional partner order reference ID.', examples: ['order-1234'] })
          .exactOptional(),
        partnerUserRef: z
          .string()
          .meta({
            description:
              'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
            examples: ['user-1234'],
          }),
        paymentAmount: z
          .string()
          .meta({
            description:
              'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
            examples: ['100.00'],
          })
          .exactOptional(),
        paymentCurrency: z
          .string()
          .meta({ description: 'The fiat currency to be converted to crypto.', examples: ['USD'] }),
        paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
            examples: ['+12055555555'],
          })
          .exactOptional(),
        phoneNumberVerifiedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
            examples: ['2025-04-24T00:00:00Z'],
          })
          .exactOptional(),
        smsVerificationId: OnrampVerificationIdSchema.meta({
          description:
            "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
        }).exactOptional(),
        emailVerificationId: OnrampVerificationIdSchema.meta({
          description:
            "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
        }).exactOptional(),
        purchaseAmount: z
          .string()
          .meta({
            description:
              'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
            examples: ['10.000000'],
          })
          .exactOptional(),
        purchaseCurrency: z
          .string()
          .meta({
            description:
              "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
            examples: ['USDC'],
          }),
        clientIp: z
          .string()
          .meta({
            description: 'The IP address of the end user requesting the onramp transaction.',
            examples: ['127.0.0.1'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description:
              'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
            examples: ['pay.coinbase.com'],
          })
          .exactOptional(),
        locale: z
          .string()
          .regex(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)
          .meta({
            description:
              "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
            examples: ['es-ES'],
          })
          .exactOptional(),
        userAuthToken: OnrampUserAuthTokenSchema.meta({
          description:
            'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        order: OnrampOrderSchema,
        paymentLink: OnrampPaymentLinkSchema.exactOptional(),
        userAuthToken: OnrampUserAuthTokenSchema.meta({
          description:
            'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OnrampOrdersOrderId: t.procedure
    .input(z.object({ orderId: z.string().regex(/^[a-f0-9\-]{36}$/) }))
    .output(z.object({ order: OnrampOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampSessions: t.procedure
    .input(OnrampSessionRequestSchema)
    .output(z.object({ session: OnrampSessionSchema, quote: OnrampQuoteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessionsChallenges: t.procedure
    .input(
      z.intersection(
        OnrampSessionRequestSchema,
        z.looseObject({}).refine((val) => ['redirectUrl'].every((key) => key in val)),
      ),
    )
    .output(OnrampMobileChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessions: t.procedure
    .input(CreateOnrampMobileSessionRequestSchema)
    .output(z.object({ session: OnrampSessionSchema }))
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
      z.object({
        paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
        userId: z
          .string()
          .meta({
            description:
              'The user identifier value. For `phone_number` type, this must be in E.164 format.',
            examples: ['+12055555555'],
          }),
        userIdType: OnrampUserIdTypeSchema,
      }),
    )
    .output(
      z.object({
        limits: z
          .array(OnrampUserLimitSchema)
          .meta({ description: 'The list of limits applicable to the user.' }),
        limitUpgradeOptions: z
          .array(OnrampLimitUpgradeOptionSchema)
          .meta({
            description:
              "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
          })
          .exactOptional(),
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
      z.object({
        pageSize: z.int().default(20).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          paymentMethods: z
            .array(PaymentMethodsPaymentMethodSchema)
            .meta({ description: 'The list of payment methods.' }),
        }),
        ListResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ paymentMethodId: PaymentMethodIdSchema }))
    .output(PaymentMethodsPaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
