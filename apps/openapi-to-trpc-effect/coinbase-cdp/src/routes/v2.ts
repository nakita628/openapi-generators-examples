import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(entity|customer)(_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/,
                ),
              ).annotate({
                description:
                  'An owner filter value. Can be a specific Owner ID (e.g. `entity_<uuid>`, `customer_<uuid>`) or an owner type wildcard (`entity`, `customer`).',
              }),
            ),
          ),
          type: Schema.optionalKey(AccountTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            accounts: Schema.Array(AccountSchema).annotate({
              description: 'The list of accounts.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Accounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema })))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema })))
    .output(Schema.toStandardSchemaV1(AppliedAccountPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsAccountIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: AccountIdSchema, accountPolicyId: AccountPolicyIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AccountsAccountIdPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: AccountIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BalancesSchema
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsAccountIdBalancesAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: AccountIdSchema, asset: AssetSchema })),
    )
    .output(Schema.toStandardSchemaV1(BalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            customers: Schema.Array(CustomerSchema).annotate({
              description: 'The list of customers.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomerRequestSchema))
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersRequirements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerType: CustomerTypeSchema,
          capabilities: Schema.Array(CapabilityNameSchema).check(Schema.isMinLength(1)),
          countryCode: Schema.optionalKey(CountryCodeSchema),
          citizenship: Schema.optionalKey(CountryCodeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequirementsMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema })))
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerIdSchema, body: UpdateCustomerRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(AccountIdSchema),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cryptocurrency address to filter by. Format depends on the network (e.g., 0x-prefixed for EVM networks, base58 for Solana).',
            }),
          ),
          type: Schema.optionalKey(DepositDestinationTypeSchema),
          network: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The blockchain network to filter by (e.g., base, ethereum). Only applies to crypto deposit destinations.',
            }),
          ),
          status: Schema.optionalKey(DepositDestinationStatusSchema),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            depositDestinations: Schema.Array(DepositDestinationSchema).annotate({
              description: 'The list of deposit destinations.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DepositDestinations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDepositDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(DepositDestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DepositDestinationsDepositDestinationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ depositDestinationId: DepositDestinationIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DepositDestinationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Transfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(TransferStatusSchema),
          accountId: Schema.optionalKey(AccountIdSchema),
          sourceAccountId: Schema.optionalKey(AccountIdSchema),
          targetAccountId: Schema.optionalKey(AccountIdSchema),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sourceAsset: Schema.optionalKey(Schema.String),
          targetAsset: Schema.optionalKey(Schema.String),
          sourceAddress: Schema.optionalKey(BlockchainAddressSchema),
          targetAddress: Schema.optionalKey(BlockchainAddressSchema),
          targetEmail: Schema.optionalKey(EmailSchema),
          transferId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            transfers: Schema.Array(TransferSchema).annotate({
              description: 'The list of transfers.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Transfers: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TransfersTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)).annotate({
            jsonSchemaExamples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TransfersTransferIdTravelRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String.check(Schema.isPattern(/^transfer_[a-f0-9\-]{36}$/)).annotate({
            jsonSchemaExamples: ['transfer_af2937b0-9846-4fe7-bfe9-ccc22d935114'],
          }),
          isSelf: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the user attests that the originating wallet belongs to them.',
              jsonSchemaExamples: [false],
            }),
          ),
          isIntermediary: Schema.optionalKey(IsIntermediarySchema),
          attestVerifiedWalletOwnership: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When `true`, you attest that the originating wallet's ownership has been verified out-of-band. Instructs Coinbase to skip the wallet verification check for this travel-rule submission.\n\n**Only valid when `isIntermediary` is `true`.** You can only attest to the originating wallet's ownership when your organization is acting as the originating VASP on behalf of your end customer, and Coinbase is acting as the intermediary VASP. Returns a `400` error if set to `true` when `isIntermediary` is `false` or omitted.",
              jsonSchemaExamples: [true],
            }),
          ),
          originator: Schema.optionalKey(
            DepositTravelRuleOriginatorSchema.annotate({
              description: 'Originator information for the travel rule submission.',
            }),
          ),
          beneficiary: Schema.optionalKey(
            DepositTravelRuleBeneficiarySchema.annotate({
              description: 'Beneficiary information for the travel rule submission.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DepositTravelRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            paymentSessions: Schema.Array(PaymentSessionSchema).annotate({
              description: 'The list of payment sessions.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(CreatePaymentSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })))
    .output(Schema.toStandardSchemaV1(PaymentSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          cancellationReason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reason for cancelling the payment session.',
              jsonSchemaExamples: ['Customer requested cancellation.'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          addresses: Schema.Array(BlockchainAddressSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(5),
            Schema.isUnique(),
          ),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          asset: Schema.optionalKey(AssetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletAuthorizationOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          optionId: Schema.String.annotate({
            description:
              'The identifier of the chosen authorization option. Must match an `optionId` from the wallet authorization options response.',
            jsonSchemaExamples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
          signedPayloads: Schema.Array(OnchainSignedPayloadSchema).annotate({
            description:
              'The processed payloads from the payer, corresponding to the payloads in the selected authorization option.',
            jsonSchemaExamples: [
              [
                {
                  payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
          metadata: Schema.optionalKey(MetadataSchema),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this wallet authorization, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-authorization-abc123'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentSessionId: PaymentSessionIdSchema })))
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          metadata: Schema.optionalKey(MetadataSchema),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this Coinbase authorization, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-authorization-abc123'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          mandateId: MandateIdSchema.annotate({
            description:
              'The ID of the mandate to authorize against. Must be in `approval_succeeded` status.',
            jsonSchemaExamples: ['mandate_82c879c1-84e1-44ed-a8c2-1ac239cf09ad'],
          }),
          metadata: Schema.optionalKey(MetadataSchema),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this authorization, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this mandate authorization, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-authorization-abc123'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdAuthorizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            authorizations: Schema.Array(AuthorizationSchema).annotate({
              description: 'The list of authorizations.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          authorizationId: AuthorizationIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            captures: Schema.Array(CaptureSchema).annotate({
              description: 'The list of captures.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          amount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A decimal representation of the amount to capture, denominated in the session's `asset`. If omitted, the full remaining capturable amount is captured.",
              jsonSchemaExamples: ['1.00'],
            }),
          ),
          finalCapture: Schema.Boolean.annotate({
            description:
              'When `true`, this capture is treated as the final one for the authorization. Any remaining capturable balance is released back to the payer immediately after the capture settles. When `false`, the remaining capturable balance stays held and is available for subsequent partial captures (subject to `captureExpiresAt`). Has no effect if `amount` equals the full capturable balance, since no remaining balance exists to release.',
            jsonSchemaExamples: [true],
          }),
          metadata: Schema.optionalKey(MetadataSchema),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this manual capture, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-capture-abc123'],
            }),
          ),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this manual capture, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, captureId: CaptureIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            voids: Schema.Array(VoidSchema).annotate({ description: 'The list of voids.' }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          metadata: Schema.optionalKey(MetadataSchema),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this void, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-void-abc123'],
            }),
          ),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this void, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoidSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdVoidsVoidId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, voidId: VoidIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoidSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            refunds: Schema.Array(RefundSchema).annotate({ description: 'The list of refunds.' }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSessionId: PaymentSessionIdSchema,
          source: RefundSourceSchema.annotate({
            description:
              'The source from which to fund the refund. Can be a CDP account, an onchain address, or a Coinbase retail account.',
            jsonSchemaExamples: [
              { accountId: 'account_af2937b0-9846-4fe7-bfe9-ccc22d935114', asset: 'usdc' },
            ],
          }),
          amount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A decimal representation of the amount to refund, denominated in the session's `asset`. If omitted, the full remaining refundable amount is refunded.",
              jsonSchemaExamples: ['0.50'],
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reason for the refund.',
              jsonSchemaExamples: ['Customer returned the item.'],
            }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
          externalReferenceId: Schema.optionalKey(
            ExternalReferenceIdSchema.annotate({
              description:
                "An optional merchant-provided internal identifier for this refund, from the merchant's own system—not visible to the payer.",
              jsonSchemaExamples: ['merchant-refund-abc123'],
            }),
          ),
          customerDisplay: Schema.optionalKey(
            OperationCustomerDisplaySchema.annotate({
              description:
                "Optional customer-facing display data for this refund, shown to the payer. Falls back to the session's `orderCode` when `referenceCode` is omitted.",
              jsonSchemaExamples: [{ referenceCode: 'REF-ABC123' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentSessionsPaymentSessionIdRefundsRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentSessionId: PaymentSessionIdSchema, refundId: RefundIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Mandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(BlockchainAddressSchema),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          status: Schema.optionalKey(MandateStatusSchema),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            mandates: Schema.Array(MandateSchema).annotate({
              description: 'The list of mandates.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(CreateMandateRequestSchema))
    .output(Schema.toStandardSchemaV1(MandateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema })))
    .output(Schema.toStandardSchemaV1(MandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional human-readable reason for canceling the mandate.',
              jsonSchemaExamples: ['Customer canceled their subscription.'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MandateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            revocations: Schema.Array(RevocationSchema).annotate({
              description: 'The list of revocations for the mandate, most recent first.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, revocationId: RevocationIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdRevocationsWallet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          optionId: Schema.String.annotate({
            description:
              'The identifier of the chosen option. Must match an `optionId` from the **Get wallet revocation options** response.',
            jsonSchemaExamples: ['opt_b2c3d4e5-f6a7-8901-bcde-f23456789012'],
          }),
          signedPayloads: Schema.Array(OnchainSignedPayloadSchema).annotate({
            description:
              'The processed payloads from the customer, corresponding to the payloads in the selected option.',
            jsonSchemaExamples: [
              [
                {
                  payloadId: 'payload_bf3048c1-0957-5gf8-cgf0-ddd33e046225',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional human-readable reason for revoking the spending allowance.',
              jsonSchemaExamples: ['Customer requested that the allowance be removed.'],
            }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdRevocationsWalletOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mandateId: MandateIdSchema })))
    .output(Schema.toStandardSchemaV1(WalletMandateRevocationOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            approvals: Schema.Array(ApprovalSchema).annotate({
              description: 'The list of approvals for the mandate, most recent first.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mandateId: MandateIdSchema, approvalId: ApprovalIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MandatesMandateIdApprovalsWallet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          optionId: Schema.String.annotate({
            description:
              'The identifier of the chosen option. Must match an `optionId` from the **Get wallet approval options** response.',
            jsonSchemaExamples: ['opt_a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
          signedPayloads: Schema.Array(OnchainSignedPayloadSchema).annotate({
            description:
              'The processed payloads from the customer, corresponding to the payloads in the selected option.',
            jsonSchemaExamples: [
              [
                {
                  payloadId: 'payload_af2937b0-9846-4fe7-bfe9-ccc22d935114',
                  signature:
                    '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab',
                },
              ],
            ],
          }),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MandatesMandateIdApprovalsWalletOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: MandateIdSchema,
          addresses: Schema.Array(BlockchainAddressSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(5),
            Schema.isUnique(),
          ),
          network: Schema.optionalKey(PaymentSourceNetworkSchema),
          asset: Schema.optionalKey(AssetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletMandateApprovalOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AcceptanceTopUpLinks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTopUpLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(TopUpLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disbursements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(PaymentActionStatusSchema),
          sourceAccountId: Schema.optionalKey(Schema.String),
          externalReferenceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            disbursements: Schema.Array(DisbursementSchema).annotate({
              description: 'The list of disbursements.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(CreateDisbursementRequestSchema))
    .output(Schema.toStandardSchemaV1(DisbursementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisbursementsDisbursementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ disbursementId: DisbursementIdSchema })))
    .output(Schema.toStandardSchemaV1(DisbursementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['createdAt=asc', 'createdAt=desc'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            endUsers: Schema.Array(EndUserSchema).annotate({
              description: 'The list of end users.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.\n\nIf `userId` is not provided in the request, the server will generate a random UUID.",
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          authenticationMethods: AuthenticationMethodsSchema,
          evmAccount: Schema.Struct({
            createSmartAccount: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, creates an EVM smart account and a default EVM EOA account as the owner. If false, only a EVM EOA account is created.',
              jsonSchemaExamples: [true],
            }),
            enableSpendPermissions: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If true, enables spend permissions for the EVM smart account.',
                jsonSchemaExamples: [true],
              }),
            ),
          }).annotate({
            description: 'Configuration for creating an EVM account for the end user.',
          }),
          solanaAccount: Schema.Struct({
            createSmartAccount: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Only false is a valid option since currently smart accounts on Solana are not supported.',
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description: 'Configuration for creating a Solana account for the end user.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersAuthValidateToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.String.annotate({
            description: 'The access token in JWT format to verify.',
            jsonSchemaExamples: [
              'eyJhbGciOiJFUzI1NiIsImtpZCI6IjA1ZGNmYTU1LWY1NzktNDg5YS1iNThhLTFlMDI5Nzk0N2VlNiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJjZHAtYXBpIiwiYXV0aF90eXBlIjoiZW1haWwiLCJleHAiOjE3NTM5ODAyOTksImlhdCI6MTc1Mzk3ODQ5OSwiaXNzIjoiY2RwLWFwaSIsImp0aSI6IjA3ZWY5M2JlLTYzMDQtNGQ1YS05NmE3LWJlMGI5MWI0ZTE3NCIsInByb2plY3RfaWQiOiJjNzRkOGI4OC0wOTNiLTQyZDItOGE4Yy1kZGM1YzVlMGViNDMiLCJzdWIiOiJjYTM4YTM4ZC0xNmE5LTRkMjYtYTcxZC0zOWY2NmY5YzZiN2UifQ.1SU0pOy-WR002qUw4hd_UmZWRSLz-ZL6v7PvQvZMKVE6a51x_tqeUeRGaTGuYl1whg0eccMObmK7FqXKRH6E4g',
            ],
          }),
        }).annotate({
          description: "The request body for a developer to verify an end user's access token.",
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EndUsersLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          oauthProvider: Schema.optionalKey(OAuth2ProviderTypeSchema),
          oauthSubject: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          siweAddress: Schema.optionalKey(BlockchainAddressSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endUsers: Schema.Array(EndUserSchema).annotate({
            description: 'The list of end users matching the lookup.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ evmAccount: EndUserEvmAccountSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdEvmSmartAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          enableSpendPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If true, enables spend permissions for the EVM smart account.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ evmSmartAccount: EndUserEvmSmartAccountSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersUserIdSolana: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ solanaAccount: EndUserSolanaAccountSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EndUsersImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              "A stable, unique identifier for the end user. The `userId` must be unique across all end users in the developer's CDP Project. It must be between 1 and 100 characters long and can only contain alphanumeric characters and hyphens.",
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          authenticationMethods: AuthenticationMethodsSchema,
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted private key to import. The private key must be encrypted using the CDP SDK's encryption scheme. This is a 32-byte raw private key.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          keyType: Schema.Literals(['evm', 'solana']).annotate({
            description:
              'The type of key being imported. Determines what type of account will be associated for the end user.',
            jsonSchemaExamples: ['evm'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          network: Schema.optionalKey(BorrowProductNetworkSchema),
          protocol: Schema.optionalKey(BorrowProductProtocolSchema),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            borrowProducts: Schema.Array(BorrowProductSchema).annotate({
              description:
                'The list of borrow products, optionally filtered by the supplied network and/or protocol.',
            }),
          }).annotate({ description: 'Response containing a list of borrow products.' })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          borrowProductId: BorrowProductIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BorrowProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          transaction: Schema.String.annotate({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signedTransaction: Schema.String.annotate({
            description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          network: Schema.Literals([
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
          ]).annotate({
            description: 'The network to send the transaction to.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          transaction: Schema.String.annotate({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionHash: Schema.String.annotate({
            description: 'The hash of the transaction, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          to: BlockchainAddressSchema.annotate({
            description: 'The 0x-prefixed address of the recipient.',
            jsonSchemaExamples: ['0x1234567890123456789012345678901234567890'],
          }),
          amount: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            jsonSchemaExamples: ['1.50'],
          }),
          network: Schema.Literals([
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
          ]).annotate({
            description: 'The EVM network to send USDC on.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          useCdpPaymaster: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use CDP Paymaster to sponsor gas fees. Only applicable for EVM Smart Accounts. When true, the transaction gas will be paid by the Paymaster, allowing users to send USDC without holding native gas tokens. Ignored for EOA accounts. Cannot be used together with `paymasterUrl`.',
              jsonSchemaExamples: [true],
            }),
          ),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                "Optional custom Paymaster URL to use for gas sponsorship. Only applicable for EVM Smart Accounts. This allows you to use your own Paymaster service instead of CDP's Paymaster. Cannot be used together with `useCdpPaymaster`.",
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionHash: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The hash of the transaction, as a 0x-prefixed hex string. Populated for EOA accounts. Null for Smart Accounts (use userOpHash instead).',
              jsonSchemaExamples: [
                '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
              ],
            }),
          ),
          userOpHash: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The hash of the user operation, as a 0x-prefixed hex string. Populated for Smart Accounts. Null for EOA accounts (use transactionHash instead).',
              jsonSchemaExamples: [
                '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
              ],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          vaultIds: Schema.optionalKey(
            Schema.Array(VaultIdSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(100),
              Schema.isUnique(),
            ),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            lendPositions: Schema.Array(LendPositionSchema).annotate({
              description:
                'The lend positions on this page. Empty when no matching positions remain.',
            }),
          }).annotate({
            description: "The account's non-zero lend positions in project-owned vaults.",
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          body: EoaVaultDepositRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoaVaultDepositResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          body: EoaVaultWithdrawRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoaVaultWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          message: Schema.String.annotate({
            description: 'The message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the message, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account belonging to the end user.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          typedData: EIP712MessageSchema,
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the typed data, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date until which the delegation is valid.',
            jsonSchemaExamples: ['2026-02-03T10:35:00Z'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date until which the delegation is valid.',
            jsonSchemaExamples: ['2026-02-03T10:35:00Z'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date until which the delegation is valid.',
            jsonSchemaExamples: ['2026-02-03T10:35:00Z'],
          }),
          walletSecretId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date until which the delegation is valid.',
            jsonSchemaExamples: ['2026-02-03T10:35:00Z'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'When revoking with a wallet authentication scheme, the ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description: 'The 0x-prefixed address of the EVM account to delegate.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          network: EvmEip7702DelegationNetworkSchema,
          enableSpendPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
              jsonSchemaExamples: [true],
            }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegationOperationId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The unique identifier for the delegation operation. Use this to poll the operation status.',
            jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          useCdpPaymaster: Schema.Boolean.annotate({
            description: 'Whether to use the CDP Paymaster for the user operation.',
            jsonSchemaExamples: [true],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'The URL of the paymaster to use for the user operation. If using the CDP Paymaster, use the `useCdpPaymaster` option.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          dataSuffix: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]+$/)).annotate({
              description:
                'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
              jsonSchemaExamples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            borrowPositions: Schema.Array(BorrowPositionSchema).annotate({
              description: 'The borrow positions held by the smart account.',
            }),
          }).annotate({ description: 'Response containing a list of borrow positions.' })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          borrowProductId: BorrowProductIdSchema,
          collateralAmount: PositiveDecimalSchema.annotate({
            description:
              'The amount of collateral to post, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).',
            jsonSchemaExamples: ['1'],
          }),
          loanAmount: PositiveDecimalSchema.annotate({
            description:
              'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).',
            jsonSchemaExamples: ['100'],
          }),
          walletSecretId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          useCdpPaymaster: Schema.Boolean.annotate({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            jsonSchemaExamples: [false],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
          paymasterContext: Schema.optionalKey(
            PaymasterContextSchema.annotate({
              description:
                'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          borrowProductId: BorrowProductIdSchema,
          addCollateralAmount: Schema.optionalKey(
            PositiveDecimalSchema.annotate({
              description:
                'The amount of collateral to add to the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC). Must not be combined with `removeCollateralAmount` or `repayLoanAmount`.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          removeCollateralAmount: Schema.optionalKey(
            PositiveDecimalSchema.annotate({
              description:
                'The amount of collateral to withdraw from the position, as a decimal string in standard unit denomination of the collateral token (i.e. "1" for 1 cbBTC).  Must not be combined with `addCollateralAmount` or `borrowLoanAmount`.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          repayLoanAmount: Schema.optionalKey(
            PositiveDecimalSchema.annotate({
              description:
                'The amount of the loan token to repay, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `borrowLoanAmount` or `addCollateralAmount`.',
              jsonSchemaExamples: ['100'],
            }),
          ),
          borrowLoanAmount: Schema.optionalKey(
            PositiveDecimalSchema.annotate({
              description:
                'The amount of the loan token to borrow, as a decimal string in standard unit denomination of the loan token (i.e. "100" for 100 USDC).  Must not be combined with `repayLoanAmount` or `removeCollateralAmount`.',
              jsonSchemaExamples: ['100'],
            }),
          ),
          walletSecretId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          useCdpPaymaster: Schema.Boolean.annotate({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            jsonSchemaExamples: [false],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
          paymasterContext: Schema.optionalKey(
            PaymasterContextSchema.annotate({
              description:
                'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          borrowProductId: BorrowProductIdSchema,
          walletSecretId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            description:
              'The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth header.',
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          useCdpPaymaster: Schema.Boolean.annotate({
            description:
              'Whether to use the CDP Paymaster for the user operation. When `true`, `paymasterUrl` must not be set.',
            jsonSchemaExamples: [false],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'Paymaster URL to use for the user operation. Must not be set when `useCdpPaymaster` is `true`.\nIf `useCdpPaymaster` is `false` and no `paymasterUrl` is set, the smart account must have sufficient funds to cover network fees.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/AbCdEf123456'],
            }),
          ),
          paymasterContext: Schema.optionalKey(
            PaymasterContextSchema.annotate({
              description:
                'Optional paymaster metadata forwarded to the configured paymaster service. Valid only when a paymaster is configured via `useCdpPaymaster: true` or a `paymasterUrl`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          body: SmartAccountVaultDepositRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartAccountVaultDepositResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          body: SmartAccountVaultWithdrawRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartAccountVaultWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          message: Schema.String.annotate({
            description: 'The base64 encoded arbitrary message to sign.',
            jsonSchemaExamples: ['SGVsbG8sIHdvcmxk'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the message, as a base58 encoded string.',
            jsonSchemaExamples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          network: Schema.optionalKey(
            Schema.Literals(['solana', 'solana-devnet']).annotate({
              description:
                'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
              jsonSchemaExamples: ['solana-devnet'],
            }),
          ),
          transaction: Schema.String.annotate({
            description: 'The base64 encoded transaction to sign.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signedTransaction: Schema.String.annotate({
            description: 'The base64 encoded signed transaction.',
            jsonSchemaExamples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          paymentRequired: X402PaymentRequiredSchema.annotate({
            description:
              'The complete x402 payment required response body from the resource server. Top-level fields (x402Version, resource, error, extensions) are preserved in the signed payment payload; acceptsIndex selects which entry from accepts is signed as paymentPayload.accepted.',
          }),
          acceptsIndex: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'Zero-based index into paymentRequired.accepts selecting which payment option to sign. Must be less than the length of accepts. The entry at this index must be a Solana network payment option for this endpoint.',
            jsonSchemaExamples: [0],
          }),
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              "The base58 encoded address of the end user's Solana account to sign with.",
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPayload: X402PaymentPayloadSchema.annotate({
            description:
              'The signed x402 payment payload. Base64-encode this and send it in the PAYMENT-SIGNATURE header of the resource request.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
            jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
          }),
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description:
              'The base58 encoded address of the Solana account belonging to the end user.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send the transaction to.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          transaction: Schema.String.annotate({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionSignature: Schema.String.annotate({
            description: 'The base58 encoded transaction signature.',
            jsonSchemaExamples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)),
          address: BlockchainAddressSchema,
          asset: AssetSchema,
          projectID: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ jsonSchemaExamples: ['8e03978e-40d5-43e8-bc93-6894a57f9324'] }),
          ),
          to: BlockchainAddressSchema.annotate({
            description: 'The base58 encoded address of the recipient.',
            jsonSchemaExamples: ['ExXhNkgYf6efh7YyqDRVxPZuzafobao1A74drUdp8trd'],
          }),
          amount: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description: 'The amount of USDC to send as a decimal string (e.g., "1.5" or "25.50").',
            jsonSchemaExamples: ['1.50'],
          }),
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send USDC on.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          createRecipientAta: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to automatically create an Associated Token Account (ATA) for the recipient if it doesn't exist. When true, the sender pays the rent-exempt minimum to create the recipient's USDC ATA. When false, the transaction will fail if the recipient doesn't have a USDC ATA.",
              jsonSchemaExamples: [true],
            }),
          ),
          walletSecretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,100}$/)).annotate({
              description:
                'Required when not using delegated signing. The ID of the Temporary Wallet Secret that was used to sign the X-Wallet-Auth Header.',
              jsonSchemaExamples: ['e051beeb-7163-4527-a5b6-35e301529ff2'],
            }),
          ),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the end user. When false, the end user is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionSignature: Schema.String.annotate({
            description: 'The base58 encoded transaction signature.',
            jsonSchemaExamples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            accounts: Schema.Array(EvmAccountSchema).annotate({
              description: 'The list of EVM accounts.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ).annotate({
              description:
                'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmAccountsByNameName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(EvmAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSendTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: Schema.Literals([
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
          ]).annotate({
            description: 'The network to send the transaction to.',
            jsonSchemaExamples: ['base-sepolia'],
          }),
          transaction: Schema.String.annotate({
            description:
              'The RLP-encoded transaction to sign and send, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionHash: Schema.String.annotate({
            description: 'The hash of the transaction, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf8f98fb6726fc936f24b2007df5cb20e2b8444ff3dfaa2a929335f432a9be2e7',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          transaction: Schema.String.annotate({
            description: 'The RLP-encoded transaction to sign, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0xf86b098505d21dba00830334509431415daf58e2c6b7323b4c58712fd92952145da79018080',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signedTransaction: Schema.String.annotate({
            description: 'The RLP-encoded signed transaction, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          hash: Schema.String.annotate({
            description: 'The arbitrary 32 byte hash to sign.',
            jsonSchemaExamples: [
              '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the hash, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          message: Schema.String.annotate({
            description: 'The message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the message, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressSignTypedData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          domain: EIP712DomainSchema,
          types: EIP712TypesSchema,
          primaryType: Schema.String.annotate({
            description:
              'The primary type of the message. This is the name of the struct in the `types` object that is the root of the message.',
            jsonSchemaExamples: ['PermitTransferFrom'],
          }),
          message: Schema.Struct({}).annotate({
            description:
              'The message to sign. The structure of this message must match the `primaryType` struct in the `types` object.',
            jsonSchemaExamples: [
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the typed data, as a 0x-prefixed hex string.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressEip7702Delegation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          network: EvmEip7702DelegationNetworkSchema,
          enableSpendPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to configure spend permissions for the upgraded, delegated account. When enabled, the account can grant permissions for third parties to spend on its behalf.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegationOperationId: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The unique identifier for the delegation operation. Use this to poll the operation status.',
            jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmEip7702DelegationOperationsDelegationOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegationOperationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmEip7702DelegationOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            accounts: Schema.Array(EvmSmartAccountSchema).annotate({
              description: 'The list of Smart Accounts.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owners: Schema.Array(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          ).annotate({
            description:
              'Today, only a single owner can be set for a Smart Account, but this is an array to allow setting multiple owners in the future.',
            jsonSchemaExamples: [['0xfc807D1bE4997e5C7B33E4d8D57e60c5b0f02B1a']],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-smart-wallet'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmSmartAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsByNameName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(EvmSmartAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted private key of the EVM account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsExportByNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              'The base64-encoded, encrypted private key of the EVM account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmSmartAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2EvmSmartAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the smart account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM smart accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-smart-account'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmSmartAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The URL of the paymaster to use for the user operation.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
          dataSuffix: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]+$/)).annotate({
              description:
                'The EIP-8021 data suffix (hex-encoded) that enables transaction attribution for the user operation.',
              jsonSchemaExamples: ['0xdddddddd62617365617070070080218021802180218021802180218021'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: EvmUserOperationNetworkSchema,
          calls: Schema.Array(EvmCallSchema).annotate({
            description: 'The list of calls to make from the Smart Account.',
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The URL of the paymaster to use for the user operation.',
              jsonSchemaExamples: ['https://api.developer.coinbase.com/rpc/v1/base/<token>'],
            }),
          ),
          paymasterContext: Schema.optionalKey(PaymasterContextSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressUserOperationsUserOpHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          userOpHash: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{64}$/)),
          signature: Schema.String.annotate({
            description:
              'The hex-encoded signature of the user operation. This should be a 65-byte signature consisting of the `r`, `s`, and `v` values of the ECDSA signature. Note that the `v` value should conform to the `personal_sign` standard, which means it should be 27 or 28.',
            jsonSchemaExamples: [
              '0x1b0c9cf8cd4554c6c6d9e7311e88f1be075d7f25b418a044f4bf2c0a42a93e212ad0a8b54de9e0b5f7e3812de3f2c6cc79aa8c3e1c02e7ad14b4a8f42012c2c01b',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: SpendPermissionNetworkSchema,
          spender: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description:
              "Entity that can spend account's tokens. Can be either a Smart Account or an EOA.",
            jsonSchemaExamples: ['0x9Fb909eA400c2b8D99Be292DADf07e63B814527c'],
          }),
          token: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description:
              'ERC-7528 native token address (e.g. "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" for native ETH), or an  ERC-20 contract address.',
            jsonSchemaExamples: ['0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'],
          }),
          allowance: Schema.String.annotate({
            description:
              'Maximum allowed value to spend, in atomic units for the specified token, within each period.',
            jsonSchemaExamples: ['1000000000000000000'],
          }),
          period: Schema.String.annotate({
            description:
              'Time duration for resetting used allowance on a recurring basis (seconds).',
            jsonSchemaExamples: ['86400'],
          }),
          start: Schema.String.annotate({
            description: 'The start time for this spend permission, in Unix seconds.',
            jsonSchemaExamples: ['0'],
          }),
          end: Schema.String.annotate({
            description: 'The expiration time for this spend permission, in Unix seconds.',
            jsonSchemaExamples: ['281474976710655'],
          }),
          salt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary salt to differentiate unique spend permissions with otherwise identical data.',
              jsonSchemaExamples: [
                '95959551014433038874972658238091428449162862973207257628575040053304171156143',
              ],
            }),
          ),
          extraData: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Arbitrary data to include in the permission.',
              jsonSchemaExamples: ['0x'],
            }),
          ),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The paymaster URL of the spend permission.',
              jsonSchemaExamples: ['https://paymaster.cdp.coinbase.com'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSmartAccountsAddressSpendPermissionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            spendPermissions: Schema.Array(SpendPermissionResponseObjectSchema).annotate({
              description: 'The spend permissions for the smart account.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressSpendPermissionsRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: SpendPermissionNetworkSchema,
          permissionHash: Schema.String.annotate({
            description: 'The hash of the spend permission to revoke.',
            jsonSchemaExamples: [
              '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
            ],
          }),
          paymasterUrl: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The paymaster URL of the spend permission.',
              jsonSchemaExamples: ['https://paymaster.cdp.coinbase.com'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvmUserOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            vaults: Schema.Array(VaultSchema).annotate({
              description: 'The list of vaults created by the project.',
            }),
          }).annotate({ description: 'Response containing a list of vaults.' })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendVaultsVaultId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ vaultId: VaultIdSchema })))
    .output(Schema.toStandardSchemaV1(VaultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LendPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          vaultIds: Schema.optionalKey(
            Schema.Array(VaultIdSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(100),
              Schema.isUnique(),
            ),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            lendPositions: Schema.Array(LendPositionSchema).annotate({
              description:
                'The lend positions on this page. Empty when no matching positions remain.',
            }),
          }).annotate({
            description:
              'Non-zero positions in the vaults discovered for the address, or in the vaults named by `vaultIds`.',
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendRedeemFees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: EoaVaultRedeemFeesRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoaVaultRedeemFeesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendRedeemFees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: SmartAccountVaultRedeemFeesRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartAccountVaultRedeemFeesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: DepositToVaultWithEvmAccountRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoaVaultDepositResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: DepositToVaultWithEvmSmartAccountRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartAccountVaultDepositResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmAccountsAddressLendWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: WithdrawFromVaultWithEvmAccountRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EoaVaultWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSmartAccountsAddressLendWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          body: WithdrawFromVaultWithEvmSmartAccountRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartAccountVaultWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmSwapsQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmSwapsNetworkSchema,
          toToken: ToTokenSchema,
          fromToken: FromTokenSchema,
          fromAmount: FromAmountSchema,
          taker: TakerSchema,
          signerAddress: Schema.optionalKey(SignerAddressSchema),
          gasPrice: Schema.optionalKey(GasPriceSchema),
          slippageBps: Schema.optionalKey(SlippageBpsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSwapPriceResponseWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmSwaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: EvmSwapsNetworkSchema,
          toToken: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description: 'The 0x-prefixed contract address of the token to receive.',
            jsonSchemaExamples: ['0x7F5c764cBc14f9669B88837ca1490cCa17c31607'],
          }),
          fromToken: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description: 'The 0x-prefixed contract address of the token to send.',
            jsonSchemaExamples: ['0x6B175474E89094C44Da98b954EedeAC495271d0F'],
          }),
          fromAmount: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description:
              'The amount of the `fromToken` to send in atomic units of the token. For example, `1000000000000000000` when sending ETH equates to 1 ETH, `1000000` when sending USDC equates to 1 USDC, etc.',
            jsonSchemaExamples: ['1000000000000000000'],
          }),
          taker: Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
            description:
              'The 0x-prefixed address that holds the `fromToken` balance and has the `Permit2` allowance set for the swap.',
            jsonSchemaExamples: ['0xAc0974bec39a17e36ba4a6b4d238ff944bacb478'],
          }),
          signerAddress: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/)).annotate({
              description:
                'The 0x-prefixed Externally Owned Account (EOA) address that will sign the `Permit2` EIP-712 permit message. This is only needed if `taker` is a smart contract.',
              jsonSchemaExamples: ['0x922f49447d8a07e3bd95bd0d56f35241523fbab8'],
            }),
          ),
          gasPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'The target gas price for the swap transaction, in Wei. For EIP-1559 transactions, this value should be seen as the `maxFeePerGas` value. If not provided, the API will use an estimate based on the current network conditions.',
              jsonSchemaExamples: ['1000000000'],
            }),
          ),
          slippageBps: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'The maximum acceptable slippage of the `toToken` in basis points. If this parameter is set to 0, no slippage will be tolerated. If not provided, the default slippage tolerance is 100 bps (i.e., 1%).',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSwapQuoteResponseWrapperSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EvmTokenBalancesNetworkAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            balances: Schema.Array(TokenBalanceSchema).annotate({
              description: 'The list of EVM token balances.',
              jsonSchemaExamples: [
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
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EvmFaucet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['base-sepolia', 'ethereum-sepolia', 'ethereum-hoodi']).annotate(
            {
              description: 'The network to request funds from.',
              jsonSchemaExamples: ['base-sepolia'],
            },
          ),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)).annotate({
            description:
              'The address to request funds to, which is a 0x-prefixed hexadecimal string.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          token: Schema.Literals(['eth', 'usdc', 'eurc', 'cbbtc']).annotate({
            description: 'The token to request funds for.',
            jsonSchemaExamples: ['eth'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionHash: Schema.String.annotate({
            description:
              'The hash of the transaction that requested the funds.\n**Note:** In rare cases, when gas conditions are unusually high, the transaction may not confirm, and the system may issue a replacement transaction to complete the faucet request. In these rare cases, the `transactionHash` will be out of sync with the actual faucet transaction that was confirmed onchain.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['project', 'account'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            policies: Schema.Array(PolicySchema).annotate({ description: 'The list of policies.' }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          scope: Schema.Literals(['project', 'account']).annotate({
            description: 'The scope of the policy.',
            jsonSchemaExamples: ['project'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ,.]{1,50}$/)).annotate({
              description:
                'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
              jsonSchemaExamples: ['Default policy'],
            }),
          ),
          rules: PolicyRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEngineSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          body: SimulatePoliciesRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ,.]{1,50}$/)).annotate({
              description:
                'An optional human-readable description for the policy.\nPolicy descriptions can consist of alphanumeric characters, spaces, commas, and periods, and be 50 characters or less.',
              jsonSchemaExamples: ['Default policy'],
            }),
          ),
          rules: PolicyRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PolicyEnginePoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
          resumeAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional future time at which the policy resumes automatically, at most 30 days from the request. If omitted, the policy stays paused until resumed.',
              jsonSchemaExamples: ['2026-09-30T12:00:00Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PolicyEnginePoliciesPolicyIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.optionalKey(PolicyGroupTypeSchema),
          policyId: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            accounts: Schema.Array(SolanaAccountSchema).annotate({
              description: 'The list of Solana accounts.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description: 'The ID of the account-level policy to apply to the account.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolanaAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolanaAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SolanaAccountsAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account. Account names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all Solana accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-wallet'],
            }),
          ),
          accountPolicy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$)|(^$)/,
              ),
            ).annotate({
              description:
                'The ID of the account-level policy to apply to the account, or an empty string to unset attached policy.',
              jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolanaAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaAccountsByNameName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(SolanaAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              "The base64-encoded, encrypted 32-byte private key of the Solana account. The private key must be encrypted using the CDP SDK's encryption scheme.",
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9-]{0,34}[A-Za-z0-9]$/),
            ).annotate({
              description:
                "An optional name for the account.\nAccount names can consist of alphanumeric characters and hyphens, and be between 2 and 36 characters long.\nAccount names must be unique across all EVM accounts in the developer's CDP Project.",
              jsonSchemaExamples: ['my-solana-wallet'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolanaAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsExportByNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          exportEncryptionKey: Schema.String.annotate({
            description:
              'The base64-encoded, public part of the RSA key in DER format used to encrypt the account private key.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPrivateKey: Schema.String.annotate({
            description:
              'The base64-encoded, encrypted private key of the Solana account which is a 32 byte raw private key. The private key is encrypted in transport using the exportEncryptionKey in the request.',
            jsonSchemaExamples: ['U2FsdGVkX1+vupppZksvRf5X5YgHq4+da+Q4qf51+Q4='],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          network: Schema.optionalKey(
            Schema.Literals(['solana', 'solana-devnet']).annotate({
              description:
                'The Solana network the transaction targets. Required when using versioned transactions that reference address lookup tables, since resolving those tables requires querying a specific network. Optional otherwise.',
              jsonSchemaExamples: ['solana-devnet'],
            }),
          ),
          transaction: Schema.String.annotate({
            description: 'The base64 encoded transaction to sign.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signedTransaction: Schema.String.annotate({
            description: 'The base64 encoded signed transaction.',
            jsonSchemaExamples: [
              'AQACAdSOvpk0UJXs/rQRXYKSI9hcR0bkGp24qGv6t0/M1XjcQpHf6AHwLcPjEtKQI7p/U0Zo98lnJ5/PZMfVq/0BAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsAddressSignMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          message: Schema.String.annotate({
            description: 'The arbitrary message to sign.',
            jsonSchemaExamples: ['Hello, world!'],
          }),
          encoding: Schema.optionalKey(
            Schema.Literals(['utf8', 'base64']).annotate({
              description:
                'The encoding of the message. Use `utf8` to sign the literal UTF-8 bytes of the message, or `base64` to decode an RFC 4648 standard Base64 string before signing. Base64 input must use the standard `+` and `/` alphabet with `=` padding where required. If omitted, the message is interpreted as UTF-8.',
              jsonSchemaExamples: ['utf8'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            description: 'The signature of the message, as a base58 encoded string.',
            jsonSchemaExamples: [
              '4YecmNqVT9QFqzuSvE9Zih3toZzNAijjXpj8xupgcC6E4VzwzFjuZBk5P99yz9JQaLRLm1K4L4FpMjxByFxQBe2h',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaAccountsSendTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['solana', 'solana-devnet']).annotate({
            description: 'The Solana network to send the transaction to.',
            jsonSchemaExamples: ['solana-devnet'],
          }),
          transaction: Schema.String.annotate({
            description:
              'The base64 encoded transaction to sign and send. This transaction can contain multiple instructions for native Solana batching.',
            jsonSchemaExamples: [
              'AQABAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAQECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8CBgMBAQAAAAIBAwQAAAAABgIAAAAAAAYDBQEBAAAGBAgAAAAABgUAAAAA6AMAAAAAAAAGBgUBAQEBBgcEAQAAAAYICgMBAQIDBgkCBgAAAAYKAwABAQEGCwMGAQEBBgwDAAABAQAAAAA=',
            ],
          }),
          useCdpSponsor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether transaction fees should be sponsored by CDP. When true, CDP sponsors the transaction fees on behalf of the server wallet. When false, the server wallet is responsible for paying the transaction fees.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionSignature: Schema.String.annotate({
            description: 'The base58 encoded transaction signature.',
            jsonSchemaExamples: [
              '5VERv8NMvzbJMEkV8xnrLkEaWRtSz9CosKDYjCJjBRnbJLgp8uirBgmQpjKhoR4tjF3ZpRzrFmBV6UjKdiSZkQUW',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SolanaFaucet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)).annotate({
            description: 'The address to request funds to, which is a base58-encoded string.',
            jsonSchemaExamples: ['HpabPRRCFbBKSuJr5PdkVvQc85FyxyTWkFM2obBRSvHT'],
          }),
          token: Schema.Literals(['sol', 'usdc', 'cbtusd']).annotate({
            description: 'The token to request funds for.',
            jsonSchemaExamples: ['sol'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionSignature: Schema.String.annotate({
            description: 'The signature identifying the transaction that requested the funds.',
            jsonSchemaExamples: [
              '4dje1d24iG2FfxwxTJJt8VSTtYXNc6AAuJwngtL97TJSqqPD3pgRZ7uh4szoU6WDrKyFTBgaswkDrCr7BqWjQqqK',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SolanaTokenBalancesNetworkAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)),
          network: ListSolanaTokenBalancesNetworkSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            balances: Schema.Array(SolanaTokenBalanceSchema).annotate({
              description: 'The list of Solana token balances.',
              jsonSchemaExamples: [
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
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataQueryRun: t.procedure
    .input(Schema.toStandardSchemaV1(OnchainDataQuerySchema))
    .output(Schema.toStandardSchemaV1(OnchainDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQueryGrammar: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          description: 'The ANTLR4 grammar for the SQL API.',
          jsonSchemaExamples: [
            'grammar SqlQuery; query: cteClause? unionStatement SEMICOLON? EOF;',
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataQuerySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database: Schema.Literals(['base', 'base_sepolia', 'solana', 'hyperevm']).pipe(
            Schema.withDecodingDefault(Effect.succeed('base')),
          ),
          table: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnchainDataSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenOwnershipNetworkAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Literals(['base', 'base-sepolia']),
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTokenAddressesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataEvmTokenBalancesNetworkAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.check(Schema.isPattern(/^0x[0-9a-fA-F]{40}$/)),
          network: ListEvmTokenBalancesNetworkSchema,
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            balances: Schema.Array(TokenBalanceSchema).annotate({
              description: 'The list of EVM token balances.',
              jsonSchemaExamples: [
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
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DataWebhooksSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          description: Schema.optionalKey(WebhookDescriptionSchema),
          eventTypes: Schema.Array(EventTypeSchema).annotate({
            description:
              'Types of events to subscribe to. Event types follow a three-part dot-separated format:\nservice.resource.verb (e.g., "onchain.activity.detected", "wallet.activity.detected", "onramp.transaction.created").\n',
            jsonSchemaExamples: [['onchain.activity.detected']],
          }),
          isEnabled: Schema.Boolean.annotate({
            description: 'Whether the subscription is enabled.',
            jsonSchemaExamples: [false],
          }),
          target: WebhookTargetSchema,
          metadata: Schema.optionalKey(WebhookMetadataSchema),
          labels: Schema.optionalKey(
            WebhookRequestLabelsSchema.annotate({
              jsonSchemaExamples: [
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DataWebhooksSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          eventId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          minCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTypeNames: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookEventListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          pageToken: Schema.optionalKey(Schema.String),
          eventId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
          ),
          minCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTypes: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(WebhookMatchStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookMatchListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          matchId: Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookMatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          pageToken: Schema.optionalKey(Schema.String),
          matchId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID(), Schema.isPattern(/^[a-f0-9\-]{36}$/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeliveryListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(/^[a-f0-9\-]{36}$/),
          ),
          deliveryId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeliveryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Verify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x402Version: X402VersionSchema,
          paymentPayload: X402PaymentPayloadSchema,
          paymentRequirements: X402PaymentRequirementsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isValid: Schema.Boolean.annotate({
            description: 'Indicates whether the payment is valid.',
            jsonSchemaExamples: [false],
          }),
          invalidReason: Schema.optionalKey(X402VerifyInvalidReasonSchema),
          invalidMessage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message describing the invalid reason.',
              jsonSchemaExamples: ['Insufficient funds'],
            }),
          ),
          payer: BlockchainAddressSchema.annotate({
            description:
              'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          extra: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional scheme-specific verify metadata returned by the facilitator.',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Settle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x402Version: X402VersionSchema,
          paymentPayload: X402PaymentPayloadSchema,
          paymentRequirements: X402PaymentRequirementsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Indicates whether the payment settlement is successful.',
            jsonSchemaExamples: [false],
          }),
          errorReason: Schema.optionalKey(X402SettleErrorReasonSchema),
          errorMessage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message describing the error reason.',
              jsonSchemaExamples: ['Insufficient funds'],
            }),
          ),
          payer: BlockchainAddressSchema.annotate({
            description:
              'The onchain address of the client that is paying for the resource.\n\nFor EVM networks, the payer will be a 0x-prefixed, checksum EVM address.\n\nFor Solana-based networks, the payer will be a base58-encoded Solana address.',
            jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
          }),
          transaction: Schema.String.check(
            Schema.isPattern(/^(0x[a-fA-F0-9]{64}|[1-9A-HJ-NP-Za-km-z]{87,88})$/),
          ).annotate({
            description:
              'The transaction of the settlement.\nFor EVM networks, the transaction will be a 0x-prefixed, EVM transaction hash.\nFor Solana-based networks, the transaction will be a base58-encoded Solana signature.',
            jsonSchemaExamples: [
              '0x89c91c789e57059b17285e7ba1716a1f5ff4c5dace0ea5a5135f26158d0421b9',
            ],
          }),
          network: Schema.String.annotate({
            description: 'The network where the settlement occurred.',
            jsonSchemaExamples: ['base'],
          }),
          amount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The amount that was settled, in atomic units.',
              jsonSchemaExamples: ['1000000'],
            }),
          ),
          extra: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional scheme-specific success metadata returned by the facilitator.',
              jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402Supported: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kinds: Schema.Array(X402SupportedPaymentKindSchema).annotate({
            description: 'The list of supported payment kinds.',
            jsonSchemaExamples: [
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
          extensions: Schema.Array(Schema.String).annotate({
            description: 'The list of supported x402 extensions.',
            jsonSchemaExamples: [['bazaar', 'builder-code', 'eip2612GasSponsoring']],
          }),
          signers: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            description:
              'A map of CAIP-2 network or protocol family patterns to their supported signer addresses.',
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['http'] })),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(X402DiscoveryResourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryMerchant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payTo: BlockchainAddressSchema,
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(X402DiscoveryMerchantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoverySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 400, {
                expected: 'a string of at most 400 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['weather forecast'] }),
          ),
          network: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eip155:8453'] }),
          ),
          asset: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['0x036CbD53842c5426634e7929541eC2318f3dCF7e'],
            }),
          ),
          scheme: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['exact'] })),
          payTo: Schema.optionalKey(
            BlockchainAddressSchema.annotate({
              jsonSchemaExamples: ['0x742d35Cc6634C0532925a3b844Bc454e4438f44e'],
            }),
          ),
          urlSubstring: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api.example.com'] }),
          ),
          maxUsdPrice: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.00'] })),
          extensions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['bazaar']] }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(5))
              .annotate({ jsonSchemaExamples: [['weather', 'data']] }),
          ),
          bundleSlugs: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(5))
              .annotate({ jsonSchemaExamples: [['defi-trading', 'onchain-data']] }),
          ),
          curatedOnly: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [true] }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(X402SearchResourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402DiscoveryMcp: t.procedure
    .input(Schema.toStandardSchemaV1(X402McpRequestSchema))
    .output(Schema.toStandardSchemaV1(X402McpResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryBundles: t.procedure
    .output(Schema.toStandardSchemaV1(X402BundlesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2X402DiscoveryBundlesBundleSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundleSlug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['defi-trading'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(X402BundleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2X402Validate: t.procedure
    .input(Schema.toStandardSchemaV1(X402ValidateRequestSchema))
    .output(Schema.toStandardSchemaV1(X402ValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerifications: t.procedure
    .input(Schema.toStandardSchemaV1(InitiateOnrampVerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(OnrampVerificationInitiationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampVerificationsVerificationIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verificationId: OnrampVerificationIdSchema,
          otpCode: Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
            description: 'The 6-digit OTP code the user received.',
            jsonSchemaExamples: ['123456'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnrampVerificationConfirmationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agreementAcceptedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp of when the user acknowledged that by using Coinbase Onramp they are accepting the Coinbase Terms (https://www.coinbase.com/legal/guest-checkout/us), User Agreement (https://www.coinbase.com/legal/user_agreement),  and Privacy Policy (https://www.coinbase.com/legal/privacy).',
              jsonSchemaExamples: ['2025-04-24T00:00:00Z'],
            }),
          ),
          destinationAddress: BlockchainAddressSchema.annotate({
            description: 'The address the purchased crypto will be sent to.',
          }),
          destinationNetwork: Schema.String.annotate({
            description:
              "The name of the crypto network the purchased currency will be sent on.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported networks for your user's location.",
            jsonSchemaExamples: ['base'],
          }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verified email address of the user requesting the onramp transaction. This email must be verified by your app (via OTP) before being used with the Onramp API.',
              jsonSchemaExamples: ['test@example.com'],
            }),
          ),
          isQuote: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If true, this API will return a quote without creating any transaction.',
          }),
          partnerOrderRef: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional partner order reference ID.',
              jsonSchemaExamples: ['order-1234'],
            }),
          ),
          partnerUserRef: Schema.String.annotate({
            description:
              'A unique string that represents the user in your app. This can be used to link individual transactions together so you can retrieve the transaction history for your users. Prefix this string with "sandbox-" (e.g. "sandbox-user-1234") to perform a sandbox transaction which will allow you to test your integration without any real transfer of funds.\n\nThis value can be used with the [Onramp User Transactions API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-onramp-transactions-by-id) to retrieve all transactions created by the user.',
            jsonSchemaExamples: ['user-1234'],
          }),
          paymentAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the amount of fiat the user wishes to pay in exchange for crypto. When using  this parameter, the returned quote will be inclusive of fees i.e. the user will pay this exact amount  of the payment currency.',
              jsonSchemaExamples: ['100.00'],
            }),
          ),
          paymentCurrency: Schema.String.annotate({
            description: 'The fiat currency to be converted to crypto.',
            jsonSchemaExamples: ['USD'],
          }),
          paymentMethod: OnrampOrderPaymentMethodTypeIdSchema,
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The phone number of the user requesting the onramp transaction in E.164 format. This phone number must  be verified by your app (via OTP) before being used with the Onramp API.\nPlease refer to the [Onramp docs](https://docs.cdp.coinbase.com/onramp/headless-onramp/overview) for more details on phone number verification requirements and best practices.',
              jsonSchemaExamples: ['+12055555555'],
            }),
          ),
          phoneNumberVerifiedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Timestamp of when the user's phone number was verified via OTP. User phone number must be verified every 60 days. If this timestamp is older than 60 days, an error will be returned.",
              jsonSchemaExamples: ['2025-04-24T00:00:00Z'],
            }),
          ),
          smsVerificationId: Schema.optionalKey(
            OnrampVerificationIdSchema.annotate({
              description:
                "The SMS verification ID returned by the Submit Onramp Verification endpoint after verifying the user's phone number. When provided, Onramp validates the server-side verification record instead of trusting `phoneNumberVerifiedAt`.",
            }),
          ),
          emailVerificationId: Schema.optionalKey(
            OnrampVerificationIdSchema.annotate({
              description:
                "The email verification ID returned by the Submit Onramp Verification endpoint after verifying the user's email address.",
            }),
          ),
          purchaseAmount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the amount of crypto the user wishes to purchase. When using this parameter the  returned quote will be exclusive of fees i.e. the user will receive this exact amount of the purchase  currency.',
              jsonSchemaExamples: ['10.000000'],
            }),
          ),
          purchaseCurrency: Schema.String.annotate({
            description:
              "The ticker (e.g. `BTC`, `USDC`, `SOL`) or the Coinbase UUID (e.g. `d85dce9b-5b73-5c3c-8978-522ce1d1c1b4`)  of the crypto asset to be purchased.\n\nUse the [Onramp Buy Options API](https://docs.cdp.coinbase.com/api-reference/rest-api/onramp-offramp/get-buy-options) to discover the supported purchase currencies for your user's location.",
            jsonSchemaExamples: ['USDC'],
          }),
          clientIp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address of the end user requesting the onramp transaction.',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The domain that the Apple Pay or Google Pay button will be rendered on. Required when using the `GUEST_CHECKOUT_APPLE_PAY` or `GUEST_CHECKOUT_GOOGLE_PAY` payment method and embedding the payment link in an iframe. Omit this field entirely for mobile iOS Apple Pay via WebView integration.',
              jsonSchemaExamples: ['pay.coinbase.com'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/)).annotate({
              description:
                "Optional [BCP-47](https://www.rfc-editor.org/info/bcp47) locale tag (e.g. `es-ES`, `pt-BR`, `en`) used to localize the hosted payment page. When provided, it is appended to the returned `paymentLink` URL and mapped to the closest locale supported by the Apple Pay and Google Pay buttons; unsupported locales fall back to the user's browser language. Any well-formed BCP-47 tag is accepted.",
              jsonSchemaExamples: ['es-ES'],
            }),
          ),
          userAuthToken: Schema.optionalKey(
            OnrampUserAuthTokenSchema.annotate({
              description:
                'Optional. A reusable token returned by a previous verified order. When provided, a returning user checking out to the same wallet is taken straight to the pay button, skipping OTP (best-effort — an invalid, expired, or different-wallet token still requires verification).',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: OnrampOrderSchema,
          paymentLink: Schema.optionalKey(OnrampPaymentLinkSchema),
          userAuthToken: Schema.optionalKey(
            OnrampUserAuthTokenSchema.annotate({
              description:
                'Present for embedded orders once the user has verified. Store this and pass it on future orders for the same user to skip OTP verification. Valid for 60 days.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OnrampOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String.check(Schema.isPattern(/^[a-f0-9\-]{36}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ order: OnrampOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampSessions: t.procedure
    .input(Schema.toStandardSchemaV1(OnrampSessionRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session: OnrampSessionSchema,
          quote: Schema.optionalKey(OnrampQuoteSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessionsChallenges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OnrampSessionRequestSchema
          const M1 = Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => ['redirectUrl'].every((key) => key in input)))
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnrampMobileChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOnrampMobileSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ session: OnrampSessionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationChallenges: t.procedure
    .output(Schema.toStandardSchemaV1(IosAttestationChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampMobileAttestationRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(IosAttestationRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(IosAttestationRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentMethodType: OnrampOrderPaymentMethodTypeIdSchema,
          userId: Schema.String.annotate({
            description:
              'The user identifier value. For `phone_number` type, this must be in E.164 format.',
            jsonSchemaExamples: ['+12055555555'],
          }),
          userIdType: OnrampUserIdTypeSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limits: Schema.Array(OnrampUserLimitSchema).annotate({
            description: 'The list of limits applicable to the user.',
          }),
          limitUpgradeOptions: Schema.optionalKey(
            Schema.Array(OnrampLimitUpgradeOptionSchema).annotate({
              description:
                "The user's limit upgrade status and associated upgrade details. Omitted when limit upgrades are not available for the calling app or user. Use the [Request Limit Upgrade](https://docs.cdp.coinbase.com/api-reference/v2/rest-api/onramp/request-limits-upgrade) endpoint to request a limit upgrade.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnrampLimitsUpgrade: t.procedure
    .input(Schema.toStandardSchemaV1(OnrampLimitUpgradeRequestSchema))
    .output(Schema.toStandardSchemaV1(OnrampLimitUpgradeEmbeddedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            paymentMethods: Schema.Array(PaymentMethodsPaymentMethodSchema).annotate({
              description: 'The list of payment methods.',
            }),
          })
          const M1 = ListResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentMethodsPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: PaymentMethodIdSchema })))
    .output(Schema.toStandardSchemaV1(PaymentMethodsPaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
