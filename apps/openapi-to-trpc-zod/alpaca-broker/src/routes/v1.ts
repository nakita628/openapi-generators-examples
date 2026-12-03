import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ACHRelationshipSchema,
  AccountCashInterestPatchSchema,
  AccountConfigurationsSchema,
  AccountCreationRequestSchema,
  AccountDRIPRequestSchema,
  AccountDocumentSchema,
  AccountExtendedSchema,
  AccountFPSLPatchSchema,
  AccountLimitSchema,
  AccountSchema,
  AccountTradingLimitSchema,
  ActivitySchema,
  ActivityTypeFilterSchema,
  AdvancedInstructionsSchema,
  AggregatePositionResponseSchema,
  AgreementSchema,
  AnnouncementSchema,
  AssetEntryRequirementsSchema,
  AssetSchema,
  AuthorizeOAuthTokenResponseSchema,
  BankAdditionalFieldsSchema,
  BankSchema,
  BatchJournalRequestSchema,
  BatchJournalResponseSchema,
  BeneficiarySchema,
  BondStatusSchema,
  CIPDocumentSchema,
  CIPIdentitySchema,
  CIPInfoSchema,
  CIPKYCSchema,
  CIPPhotoSchema,
  CIPProviderSchema,
  CIPWatchlistSchema,
  CommissionTypeSchema,
  ContactSchema,
  CorrespondentLimitSchema,
  CountryInfosSchema,
  CreateAgreementRequestSchema,
  CreateIFTransferRequestSchema,
  CreateJITSettlementRequestSchema,
  CreateJournalRequestSchema,
  CreateSettlementRequestSchema,
  CreateSimulatedIncomingWireRequestSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  DailyTradingLimitSchema,
  DisclosuresSchema,
  DoNotExerciseRequestSchema,
  DoNotExerciseResponseSchema,
  EnabledAssetClassSchema,
  EoDCashInterestReportResponseSchema,
  ExerciseResponseSchema,
  FPSLAnalyticsLoansResponseSchema,
  FPSLTierSchema,
  FeePaymentMethodSchema,
  IPOOfferingListResponseSchema,
  IPOOfferingResponseSchema,
  IdentitySchema,
  InstantFundingSchema,
  InstantFundingStatusSchema,
  IssueOAuthTokenResponseSchema,
  JITLedgerAccountSchema,
  JITReportDownloadURLSchema,
  JITReportTypeSchema,
  JNLCSchema,
  JournalSchema,
  JournalStatusSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  ListAPRTiersResponseSchema,
  ListFPSLLoansResponseSchema,
  ListSortBySchema,
  MLegOrderLegSchema,
  NextPageTokenSchema,
  OAuthTokenRequestSchema,
  OathClientResponseSchema,
  OnfidoSDKOutcomeSchema,
  OptionContractSchema,
  OptionsApprovalResponseSchema,
  OptionsApprovalStatusSchema,
  OptionsApprovalsListSchema,
  OrderClassSchema,
  OrderClosedResponseSchema,
  OrderSchema,
  OrderSideSchema,
  OrderTypeSchema,
  OvercontributedIRAAccountSchema,
  OwnerDocumentUploadRequestSchema,
  PortfolioHistorySchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioRunSchema,
  PortfolioSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightRequestSchema,
  PositionClosedResponseSchema,
  PositionIntentSchema,
  PositionSchema,
  RebalancingConditionsSchema,
  ReportsResponseSchema,
  ReverseBatchJournalRequestSchema,
  SearchVASPsResponseSchema,
  SettlementResponseSchema,
  SettlementsResponseSchema,
  SignedAgreementSchema,
  SimulatedIncomingWireSchema,
  SortOrderSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRedeemResponseSchema,
  TokenizationRequestSchema,
  TradeAccountSchema,
  TradeMarkerSchema,
  TransactionSchema,
  TransferDirectionSchema,
  TransferIRASchema,
  TransferSchema,
  TransferTypeSchema,
  TravelRuleInfoSchema,
  TreasurySubtypeSchema,
  TrustedContactSchema,
  UsCorporatesRespSchema,
  UsTreasuriesRespSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accounts: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.string().exactOptional(),
        sort: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        entities: z
          .enum([
            'agreements',
            'contact',
            'disclosures',
            'documents',
            'identity',
            'trading_configurations',
            'trusted_contact',
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(AccountExtendedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(AccountCreationRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountId: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(AccountExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        agreements: z
          .array(AgreementSchema)
          .meta({
            description:
              'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
          })
          .exactOptional(),
        allow_instant_ach: z
          .boolean()
          .meta({
            description:
              'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
          })
          .exactOptional(),
        beneficiaries: z.array(BeneficiarySchema).exactOptional(),
        cash_interest: AccountCashInterestPatchSchema.exactOptional(),
        contact: ContactSchema.exactOptional(),
        disclosures: DisclosuresSchema.exactOptional(),
        drip: AccountDRIPRequestSchema.exactOptional(),
        enabled_assets: z
          .array(EnabledAssetClassSchema)
          .meta({
            description:
              'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
          })
          .exactOptional(),
        fpsl: AccountFPSLPatchSchema.exactOptional(),
        identity: IdentitySchema.exactOptional(),
        primary_account_holder_id: z
          .uuid()
          .meta({
            description:
              'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
          })
          .exactOptional(),
        trusted_contact: TrustedContactSchema.exactOptional(),
      }),
    )
    .output(AccountExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdAchRelationships: t.procedure
    .input(z.object({ account_id: z.uuid(), statuses: z.string().exactOptional() }))
    .output(z.array(ACHRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        account_owner_name: z.string().min(1),
        bank_account_number: z
          .string()
          .min(1)
          .meta({ description: 'In sandbox, this still must be a valid format' }),
        bank_account_type: z
          .enum(['CHECKING', 'SAVINGS'])
          .meta({ description: 'Must be `CHECKING` or `SAVINGS`' }),
        bank_routing_number: z
          .string()
          .min(1)
          .meta({ description: 'In sandbox, this still must be a valid format' }),
        instant: z.boolean().exactOptional(),
        nickname: z.string().min(1).exactOptional(),
        processor_token: z
          .string()
          .meta({ description: 'If using Plaid, you can specify a Plaid processor token here ' })
          .exactOptional(),
      }),
    )
    .output(ACHRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId: t.procedure
    .input(z.object({ account_id: z.uuid(), ach_relationship_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdActionsClose: t.procedure
    .input(z.object({ account_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCip: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(CIPInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCip: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        document: CIPDocumentSchema.exactOptional(),
        id: z.uuid().meta({ description: 'ID of this CIPInfo' }).exactOptional(),
        identity: CIPIdentitySchema.exactOptional(),
        kyc: CIPKYCSchema.exactOptional(),
        photo: CIPPhotoSchema.exactOptional(),
        provider_name: z
          .array(CIPProviderSchema)
          .meta({ description: 'List of KYC providers this information came from' })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        watchlist: CIPWatchlistSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocuments: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        type: z
          .enum([
            'account_application',
            'account_statement',
            'crypto_account_statement',
            'options_application',
            'tax_statement',
            'trade_confirmation_json',
            'trade_confirmation',
          ])
          .meta({ examples: ['account_statement'] })
          .exactOptional(),
      }),
    )
    .output(z.array(AccountDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsDocumentIdDownload: t.procedure
    .input(z.object({ account_id: z.uuid(), document_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdDocumentsUpload: t.procedure
    .input(z.object({ account_id: z.uuid(), body: z.array(OwnerDocumentUploadRequestSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownload: t.procedure
    .input(z.object({ account_id: z.string(), document_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdOnfidoSdk: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        outcome: OnfidoSDKOutcomeSchema,
        reason: z
          .string()
          .meta({ description: 'Any additional information related to the outcome' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'The SDK token associated with the SDK flow you are updating the outcome for',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdOnfidoSdkTokens: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        referrer: z.string().exactOptional(),
        platform: z.string().exactOptional(),
      }),
    )
    .output(z.object({ token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdOptionsApproval: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        level: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
            examples: [3],
          })
          .exactOptional(),
      }),
    )
    .output(OptionsApprovalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ examples: ['ACTIVE'] })
          .exactOptional(),
        bank_name: z.string().exactOptional(),
      }),
    )
    .output(z.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        account_number: z.string(),
        bank_code: z.string().meta({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
        bank_code_type: z
          .enum(['ABA', 'BIC'])
          .meta({ description: 'ABA (Domestic) or BIC (International)' }),
        city: z
          .string()
          .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
          .exactOptional(),
        extra_fields: BankAdditionalFieldsSchema.exactOptional(),
        name: z.string().meta({ description: 'Name of recipient bank' }),
        postal_code: z
          .string()
          .meta({
            description:
              'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
          })
          .exactOptional(),
        state_province: z
          .string()
          .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
          .exactOptional(),
        street_address: z
          .string()
          .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
          .exactOptional(),
      }),
    )
    .output(BankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdRecipientBanksBankId: t.procedure
    .input(z.object({ account_id: z.uuid(), bank_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackMint: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        client_account_id: z
          .uuid()
          .meta({
            description:
              'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
          })
          .exactOptional(),
        client_external_account_id: z
          .string()
          .meta({
            description:
              "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
            deprecated: true,
          })
          .exactOptional(),
        network: TokenizationNetworkSchema.exactOptional(),
        tokenization_request_id: z
          .uuid()
          .meta({ description: 'Unique identifier of the tokenization request' }),
        tx_hash: z
          .string()
          .meta({ description: 'Transaction hash of the completed request on the blockchain' }),
        wallet_address: z
          .string()
          .meta({ description: 'The wallet address to receive the tokenized asset' })
          .exactOptional(),
      }),
    )
    .output(TokenizationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackRedeem: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        client_account_id: z
          .uuid()
          .meta({
            description:
              'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
          })
          .exactOptional(),
        client_external_account_id: z
          .string()
          .meta({
            description:
              "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
            deprecated: true,
          })
          .exactOptional(),
        issuer_request_id: z
          .string()
          .meta({ description: 'Unique identifier of the redemption request set by the issuer' }),
        network: TokenizationNetworkSchema,
        qty: z
          .string()
          .meta({
            description: 'The quantity to convert into the underlying asset. It can be fractional.',
          }),
        token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
        tx_hash: z
          .string()
          .meta({ description: 'Transaction hash of the completed request on the blockchain' }),
        underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
        wallet_address: z
          .string()
          .meta({ description: 'The address where the redeemed tokens were originally held' }),
      }),
    )
    .output(TokenizationRedeemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationMint: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        client_request_id: z
          .string()
          .max(128)
          .meta({
            description:
              'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
          })
          .exactOptional(),
        issuer: TokenizationIssuerSchema,
        network: TokenizationNetworkSchema,
        qty: z
          .string()
          .meta({
            description:
              'The underlying quantity to convert into the tokenized asset. It can be fractional.',
          }),
        underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
        wallet_address: z
          .string()
          .meta({ description: 'The wallet address to receive the tokenized asset' }),
      }),
    )
    .output(TokenizationMintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequests: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        type: z.enum(['mint', 'redeem']).exactOptional(),
        status: z.enum(['pending', 'rejected', 'completed']).exactOptional(),
        underlying_symbol: z.string().exactOptional(),
        issuer: TokenizationIssuerSchema.exactOptional(),
        network: TokenizationNetworkSchema.exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
          .exactOptional(),
      }),
    )
    .output(z.array(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId: t.procedure
    .input(z.object({ account_id: z.uuid(), tokenization_request_id: z.uuid() }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByClientRequestId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        issuer_request_id: z.string().meta({ examples: ['ABCDEF123'] }),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransfers: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        direction: z.enum(['INCOMING', 'OUTGOING']).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(z.array(TransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTransfers: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        additional_information: z
          .string()
          .nullable()
          .meta({ description: 'Additional details for when type = `wire`' })
          .exactOptional(),
        amount: z.string().meta({ description: 'Must be > 0.00' }),
        bank_id: z
          .uuid()
          .meta({
            description:
              'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
          })
          .exactOptional(),
        direction: TransferDirectionSchema,
        fee_payment_method: FeePaymentMethodSchema.exactOptional(),
        ira: TransferIRASchema.exactOptional(),
        relationship_id: z
          .uuid()
          .meta({
            description:
              'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
          })
          .exactOptional(),
        transfer_type: TransferTypeSchema,
      }),
    )
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTransfersTransferId: t.procedure
    .input(z.object({ account_id: z.uuid(), transfer_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWallets: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        asset: z.string().exactOptional(),
        chain: z.enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).exactOptional(),
        network: z.enum(['ethereum', 'solana']).exactOptional(),
      }),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        address: z.string().meta({ description: 'The destination wallet address' }),
        amount: z
          .string()
          .meta({
            description:
              "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
          }),
        asset: z.string(),
        chain: z
          .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
          .meta({
            description:
              'Optional chain identifier. The blockchain network used for the withdrawal.',
          })
          .exactOptional(),
      }),
    )
    .output(CryptoTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfersTransferId: t.procedure
    .input(z.object({ account_id: z.uuid(), transfer_id: z.string() }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(WhitelistedAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        address: z.string().meta({ description: 'The address to be whitelisted' }).exactOptional(),
        asset: z
          .string()
          .meta({ description: 'Symbol of underlying asset for the whitelisted address' })
          .exactOptional(),
        chain: z
          .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
          .meta({
            description:
              'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
          })
          .exactOptional(),
        travel_rule_info: TravelRuleInfoSchema.exactOptional(),
      }),
    )
    .output(WhitelistedAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(z.object({ account_id: z.uuid(), whitelisted_address_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        whitelisted_address_id: z.uuid(),
        travel_rule_info: TravelRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivities: t.procedure
    .input(
      z.object({
        account_id: z.uuid().exactOptional(),
        activity_types: z.array(ActivityTypeFilterSchema).exactOptional(),
        category: z.enum(['trade_activity', 'non_trade_activity']).exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivitiesActivityType: t.procedure
    .input(
      z.object({
        activity_type: ActivityTypeFilterSchema,
        account_id: z.uuid().exactOptional(),
        order_id: z
          .uuid()
          .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
          .exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIraExcessContributions: t.procedure
    .output(z.array(OvercontributedIRAAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsOptionsApprovals: t.procedure
    .input(
      z.object({
        account_id: z
          .uuid()
          .meta({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] })
          .exactOptional(),
        requested_level: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          })
          .exactOptional(),
        approved_level: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            examples: [3],
          })
          .exactOptional(),
        status: OptionsApprovalStatusSchema.exactOptional(),
        page_size: z.int().min(1).max(1000).default(1000).exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
      }),
    )
    .output(OptionsApprovalsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsPositions: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(
      z.object({
        as_of: z.iso.datetime({ offset: true }).exactOptional(),
        positions: z.object({}).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agreements: t.procedure
    .input(CreateAgreementRequestSchema)
    .output(SignedAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      z.object({
        status: z
          .enum(['active', 'inactive', 'all'])
          .default('all')
          .meta({ examples: ['all'] })
          .exactOptional(),
        asset_class: z
          .enum(['us_equity', 'crypto'])
          .default('us_equity')
          .meta({ examples: ['us_equity'] })
          .exactOptional(),
        attributes: z
          .array(
            z.enum([
              'ptp_no_exception',
              'ptp_with_exception',
              'ipo',
              'has_options',
              'options_late_close',
              'fractional_eh_enabled',
              'overnight_tradable',
              'overnight_halted',
            ]),
          )
          .default([])
          .meta({ examples: [['ptp_no_exception', 'ipo']] })
          .exactOptional(),
      }),
    )
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsSymbolOrAssetId: t.procedure
    .input(z.object({ symbol_or_asset_id: z.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsEntryRequirements: t.procedure
    .input(z.object({ symbols: z.string() }))
    .output(z.array(AssetEntryRequirementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsCorporates: t.procedure
    .input(
      z.object({
        bond_status: BondStatusSchema.exactOptional(),
        isins: z.string().exactOptional(),
        cusips: z.string().exactOptional(),
        tickers: z.string().exactOptional(),
      }),
    )
    .output(UsCorporatesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsTreasuries: t.procedure
    .input(
      z.object({
        subtype: TreasurySubtypeSchema.exactOptional(),
        bond_status: BondStatusSchema.exactOptional(),
        cusips: z.string().exactOptional(),
        isins: z.string().exactOptional(),
      }),
    )
    .output(UsTreasuriesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Calendar: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
      }),
    )
    .output(LegacyPublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CashInterestAprTiers: t.procedure.output(ListAPRTiersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Clock: t.procedure.output(LegacyClockSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CorporateActionsAnnouncements: t.procedure
    .input(
      z.object({
        ca_types: z.string(),
        since: z.iso.date(),
        until: z.iso.date(),
        symbol: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        date_type: z
          .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
          .exactOptional(),
      }),
    )
    .output(z.array(AnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CorporateActionsAnnouncementsId: t.procedure
    .input(z.object({ id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountryInfo: t.procedure.output(CountryInfosSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EventsAccountsStatus: t.procedure
    .input(
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.int().exactOptional(),
        until_id: z.int().exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsJournalsStatus: t.procedure
    .input(
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.int().exactOptional(),
        until_id: z.int().exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsNta: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.int().exactOptional(),
        until_id: z.int().exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
        include_preprocessing: z.boolean().exactOptional(),
        group_id: z.uuid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsTransfersStatus: t.procedure
    .input(
      z.object({
        since: z.iso.date().exactOptional(),
        until: z.iso.date().exactOptional(),
        since_id: z.int().exactOptional(),
        until_id: z.int().exactOptional(),
        since_ulid: z.ulid().exactOptional(),
        until_ulid: z.ulid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslAnalyticsAccountIdLoans: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(FPSLAnalyticsLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslLoans: t.procedure
    .input(
      z.object({
        account_id: z.uuid().exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        page_token: z.string().exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(ListFPSLLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslTiers: t.procedure.output(z.array(FPSLTierSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFunding: t.procedure
    .input(
      z.object({
        sort_by: ListSortBySchema.exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(1).exactOptional(),
        system_date: z.iso.date().exactOptional(),
        deadline: z.iso.date().exactOptional(),
        status: InstantFundingStatusSchema.exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(InstantFundingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFunding: t.procedure
    .input(CreateIFTransferRequestSchema)
    .output(InstantFundingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingInstantFundingId: t.procedure
    .input(z.object({ instant_funding_id: z.string() }))
    .output(InstantFundingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InstantFundingInstantFundingId: t.procedure
    .input(z.object({ instant_funding_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingLimits: t.procedure.output(CorrespondentLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFundingLimitsAccounts: t.procedure
    .input(z.object({ account_numbers: z.array(z.string()) }))
    .output(z.array(AccountLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingReports: t.procedure
    .input(
      z.object({
        report_type: z.enum(['summary', 'detail']).exactOptional(),
        system_date: z.iso.date().exactOptional(),
      }),
    )
    .output(z.array(ReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlements: t.procedure
    .input(z.object({ statuses: z.string().exactOptional() }))
    .output(SettlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstantFundingSettlements: t.procedure
    .input(CreateSettlementRequestSchema)
    .output(SettlementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlementsSettlementId: t.procedure
    .input(z.object({ settlement_id: z.uuid() }))
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Ipos: t.procedure
    .input(
      z.object({
        availability: z.enum(['available', 'not_available', 'closed']).exactOptional(),
        ticker: z.string().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(IPOOfferingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IposOfferingReference: t.procedure
    .input(z.object({ offering_reference: z.string() }))
    .output(IPOOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlements: t.procedure
    .input(z.object({ statuses: z.string().exactOptional() }))
    .output(SettlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JitSettlements: t.procedure
    .input(CreateJITSettlementRequestSchema)
    .output(SettlementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlementsSettlementId: t.procedure
    .input(z.object({ settlement_id: z.uuid() }))
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Journals: t.procedure
    .input(
      z.object({
        after: z.iso.date().exactOptional(),
        before: z.iso.date().exactOptional(),
        status: JournalStatusSchema.exactOptional(),
        entry_type: z.enum(['JNLC', 'JNLS']).exactOptional(),
        to_account: z.uuid().exactOptional(),
        from_account: z.uuid().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(JournalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Journals: t.procedure
    .input(CreateJournalRequestSchema)
    .output(JournalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalsJournalId: t.procedure
    .input(z.object({ journal_id: z.uuid() }))
    .output(JournalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalsJournalId: t.procedure.input(z.object({ journal_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JournalsBatch: t.procedure
    .input(BatchJournalRequestSchema)
    .output(z.array(BatchJournalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsReverseBatch: t.procedure
    .input(ReverseBatchJournalRequestSchema)
    .output(z.array(JNLCSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthAuthorize: t.procedure
    .input(OAuthTokenRequestSchema)
    .output(AuthorizeOAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OauthClientsClientId: t.procedure
    .input(
      z.object({
        client_id: z.uuid(),
        response_type: z
          .enum(['code', 'token'])
          .meta({ examples: ['token'] })
          .exactOptional(),
        redirect_uri: z
          .string()
          .meta({ examples: ['https://example.com/authorize'] })
          .exactOptional(),
        scope: z
          .string()
          .meta({ examples: ['general'] })
          .exactOptional(),
      }),
    )
    .output(OathClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure
    .input(OAuthTokenRequestSchema)
    .output(IssueOAuthTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContracts: t.procedure
    .input(
      z.object({
        underlying_symbols: z.string().exactOptional(),
        show_deliverables: z.boolean().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        expiration_date: z.iso.date().exactOptional(),
        expiration_date_gte: z.iso.date().exactOptional(),
        expiration_date_lte: z.iso.date().exactOptional(),
        root_symbol: z.string().exactOptional(),
        type: z.enum(['call', 'put']).exactOptional(),
        style: z.enum(['american', 'european']).exactOptional(),
        strike_price_gte: z.number().exactOptional(),
        strike_price_lte: z.number().exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
        limit: z.int().exactOptional(),
        ppind: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: NextPageTokenSchema.exactOptional(),
        option_contracts: z.array(OptionContractSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContractsSymbolOrId: t.procedure
    .input(z.object({ symbol_or_id: z.string() }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfolios: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
        portfolio_id: z.string().exactOptional(),
        status: z.enum(['active', 'inactive', 'needs_adjustment']).exactOptional(),
      }),
    )
    .output(z.array(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingPortfolios: t.procedure
    .input(
      z.object({
        cooldown_days: z
          .int()
          .meta({
            description:
              'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Text to describe portfolio' }).exactOptional(),
        name: z.string().meta({ description: 'Name of portfolio' }).exactOptional(),
        rebalance_conditions: z
          .array(RebalancingConditionsSchema)
          .meta({ description: 'Rebalancing conditions for portfolio' })
          .exactOptional(),
        weights: z
          .array(PortfolioWeightRequestSchema)
          .meta({
            description:
              'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
          })
          .exactOptional(),
      }),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(z.object({ portfolio_id: z.string() }))
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(z.object({ portfolio_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(
      z.object({
        portfolio_id: z.string(),
        cooldown_days: z
          .int()
          .meta({ description: 'Used to update portfolio cooldown days.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Used to update portfolio description.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Used to update portfolio name.' }).exactOptional(),
        rebalance_conditions: z
          .array(RebalancingConditionsSchema)
          .meta({
            description:
              "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
          })
          .exactOptional(),
        weights: z
          .array(PortfolioWeightRequestSchema)
          .meta({ description: 'Used to update portfolio weights.' })
          .exactOptional(),
      }),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRuns: t.procedure
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        page_token: z
          .int32()
          .min(0)
          .max(1000000)
          .default(0)
          .meta({ examples: [100] })
          .exactOptional(),
        limit: z
          .int32()
          .min(1)
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: z
          .int32()
          .nullable()
          .meta({
            description:
              'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
            examples: [100],
          }),
        runs: z
          .array(PortfolioRunSchema)
          .meta({
            examples: [
              [
                {
                  account_id: '4db36989-6565-4011-9126-39fe6b3d9bf6',
                  id: '0f9e8a7b-1c2d-4e3f-9a0b-1c2d3e4f5a6b',
                  initiated_from: 'api',
                  portfolio_id: '9b2c1d4e-8f7a-4c3b-9d2e-1f0a8b7c6d5e',
                  status: 'COMPLETED_SUCCESS',
                  type: 'full_rebalance',
                  updated_at: '2025-01-15T16:30:00Z',
                },
              ],
            ],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingRuns: t.procedure
    .input(
      z.object({
        account_id: z.uuid().meta({ description: 'The account to create the run for.' }),
        amount: z
          .union([z.string(), z.number()])
          .nullable()
          .meta({
            description:
              'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
          })
          .exactOptional(),
        type: z
          .enum(['full_rebalance', 'invest_cash'])
          .meta({ description: 'The kind of rebalance run to create.' }),
        weights: z
          .array(PortfolioWeightRequestSchema)
          .meta({
            description:
              "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRunsRunId: t.procedure
    .input(z.object({ run_id: z.string() }))
    .output(PortfolioRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingRunsRunId: t.procedure.input(z.object({ run_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RebalancingSubscriptions: t.procedure
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        portfolio_id: z.string().exactOptional(),
        page_token: z
          .int32()
          .min(0)
          .max(1000000)
          .default(0)
          .meta({ examples: [100] })
          .exactOptional(),
        limit: z
          .int32()
          .min(1)
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: z
          .int32()
          .nullable()
          .meta({
            description:
              'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
            examples: [100],
          }),
        subscriptions: z.array(PortfolioSubscriptionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingSubscriptions: t.procedure
    .input(
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
          })
          .exactOptional(),
        portfolio_id: z
          .string()
          .meta({ description: 'Portfolio ID. Portfolio must be active' })
          .exactOptional(),
        trade_marker: TradeMarkerSchema.default('discretionary')
          .meta({
            description:
              "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          })
          .exactOptional(),
      }),
    )
    .output(PortfolioSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscription_id: z.string() }))
    .output(PortfolioSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscription_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodAggregatePositions: t.procedure
    .input(
      z.object({
        date: z.iso.date(),
        symbols: z.string().exactOptional(),
        firm_accounts: z.string().exactOptional(),
      }),
    )
    .output(z.array(AggregatePositionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodCashInterest: t.procedure
    .input(
      z.object({
        account_id: z.uuid().exactOptional(),
        date: z.iso.date().exactOptional(),
        after: z.iso.date().exactOptional(),
        before: z.iso.date().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        page_size: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(EoDCashInterestReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodPositions: t.procedure
    .input(
      z.object({
        account_id: z.uuid().exactOptional(),
        asset: z.string().exactOptional(),
        asof: z.iso.date().exactOptional(),
        page_token: z
          .string()
          .meta({ examples: ['MA=='] })
          .exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        asof: z.iso
          .date()
          .meta({ description: "The date of the snapshot in the 'YYYY-MM-DD' format." })
          .exactOptional(),
        next_page_token: NextPageTokenSchema.exactOptional(),
        positions: z
          .record(z.string(), z.array(PositionSchema))
          .meta({ description: 'A detailed map of account IDs to their respective positions.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestingIncomingWires: t.procedure
    .input(CreateSimulatedIncomingWireRequestSchema)
    .output(SimulatedIncomingWireSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccount: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(TradeAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdAccountConfigurations: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        disable_overnight_trading: z
          .boolean()
          .meta({ description: 'If true, overnight trading is disabled.' })
          .exactOptional(),
        fractional_trading: z
          .boolean()
          .meta({ description: 'If true, account is able to participate in fractional trading' })
          .exactOptional(),
        max_margin_multiplier: z
          .string()
          .meta({
            description:
              'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
          })
          .exactOptional(),
        max_options_trading_level: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
          })
          .exactOptional(),
        no_shorting: z
          .boolean()
          .meta({ description: 'If true, account becomes long-only mode.' })
          .exactOptional(),
        ptp_no_exception_entry: z
          .boolean()
          .meta({
            description:
              'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
          })
          .exactOptional(),
        suspend_trade: z
          .boolean()
          .meta({ description: 'If true, new orders are blocked.' })
          .exactOptional(),
        trade_confirm_email: z
          .enum(['all', 'none'])
          .meta({ description: 'all or none. If none, emails for order fills are not sent.' })
          .exactOptional(),
      }),
    )
    .output(AccountConfigurationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccountPortfolioHistory: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        period: z
          .string()
          .meta({ examples: ['7D', '4W', '1M', '1A'] })
          .exactOptional(),
        timeframe: PortfolioHistoryTimeframeSchema.exactOptional(),
        intraday_reporting: z
          .enum(['market_hours', 'extended_hours', 'continuous'])
          .default('market_hours')
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        pnl_reset: z.enum(['no_reset', 'per_day']).default('per_day').exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
          .exactOptional(),
        extended_hours: z.string().exactOptional(),
        cashflow_types: z.string().exactOptional(),
      }),
    )
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdLimits: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountTradingLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        status: z.enum(['open', 'closed', 'all']).exactOptional(),
        limit: z
          .int()
          .meta({ examples: [500] })
          .exactOptional(),
        asset_class: z.array(z.enum(['us_equity', 'us_option', 'crypto', 'all'])).exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        nested: z.boolean().exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['AAPL,TSLA,MSFT'] })
          .exactOptional(),
        qty_above: z.string().exactOptional(),
        qty_below: z.string().exactOptional(),
        subtag: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
        client_order_id: z
          .string()
          .max(128)
          .meta({
            description:
              'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
            examples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'],
          })
          .exactOptional(),
        commission: z
          .string()
          .meta({
            description: 'The commission you want to collect from the user.',
            examples: ['1.0'],
          })
          .exactOptional(),
        commission_bps: z
          .string()
          .meta({
            description:
              '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
            examples: ['10'],
            deprecated: true,
          })
          .exactOptional(),
        commission_type: CommissionTypeSchema.exactOptional(),
        extended_hours: z
          .boolean()
          .meta({
            description:
              'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
            examples: [false],
          })
          .exactOptional(),
        instructions: z.string().exactOptional(),
        legs: z
          .array(MLegOrderLegSchema)
          .max(4)
          .meta({ description: 'list of order legs (<= 4)' })
          .exactOptional(),
        limit_price: z
          .string()
          .meta({
            description:
              'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
            examples: ['3.14'],
          })
          .exactOptional(),
        notional: z
          .string()
          .meta({
            description:
              'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
            examples: ['3'],
          })
          .exactOptional(),
        order_class: OrderClassSchema.exactOptional(),
        position_intent: PositionIntentSchema.exactOptional(),
        qty: z
          .string()
          .meta({
            description:
              '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
            examples: ['4.124'],
          })
          .exactOptional(),
        side: OrderSideSchema.exactOptional(),
        source: z.string().exactOptional(),
        stop_loss: z
          .object({
            limit_price: z
              .string()
              .meta({ examples: ['3.14'] })
              .exactOptional(),
            stop_price: z
              .string()
              .meta({ examples: ['3.14'] })
              .exactOptional(),
          })
          .meta({ description: 'Takes in a string/number values for stop_price and limit_price' })
          .exactOptional(),
        stop_price: z
          .string()
          .meta({ description: 'Required if type is stop or stop_limit', examples: ['3.14'] })
          .exactOptional(),
        subtag: z.string().exactOptional(),
        swap_fee_bps: z.string().exactOptional(),
        symbol: z
          .string()
          .meta({
            description:
              'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
            examples: ['AAPL'],
          })
          .exactOptional(),
        take_profit: z
          .object({
            limit_price: z
              .string()
              .meta({ examples: ['3.14'] })
              .exactOptional(),
          })
          .meta({ description: 'Takes in a string/number value for limit_price' })
          .exactOptional(),
        time_in_force: TimeInForceSchema,
        trail_percent: z
          .string()
          .meta({
            description:
              'If type is trailing_stop, then one of trail_price or trail_percent is required',
            examples: ['5.0'],
          })
          .exactOptional(),
        trail_price: z
          .string()
          .meta({
            description:
              'If type is trailing_stop, then one of trail_price or trail_percent is required',
            examples: ['3.14'],
          })
          .exactOptional(),
        type: OrderTypeSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrders: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(z.array(OrderClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(z.object({ account_id: z.uuid(), order_id: z.uuid() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(z.object({ account_id: z.uuid(), order_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        order_id: z.uuid(),
        advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
        client_order_id: z
          .string()
          .max(128)
          .meta({
            description:
              'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
            examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
          })
          .exactOptional(),
        limit_price: z
          .string()
          .meta({
            description:
              "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
            examples: ['3.14'],
          })
          .exactOptional(),
        notional: z
          .string()
          .meta({
            description:
              'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
            examples: ['750'],
          })
          .exactOptional(),
        qty: z
          .string()
          .meta({
            description:
              'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
            examples: ['4'],
          })
          .exactOptional(),
        stop_price: z
          .string()
          .meta({
            description: "Required if original order's `type` field was stop or stop_limit",
            examples: ['3.14'],
          })
          .exactOptional(),
        time_in_force: TimeInForceSchema.exactOptional(),
        trail: z
          .string()
          .meta({
            description: 'The new value of the trail_price or trail_percent',
            examples: ['3.14'],
          })
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrdersEstimation: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        notional: z.string().exactOptional(),
        side: OrderSideSchema.exactOptional(),
        swap_fee_bps: z.int().exactOptional(),
        symbol: z.string().exactOptional(),
        time_in_force: TimeInForceSchema.exactOptional(),
        type: OrderTypeSchema.exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersByClientOrderId: t.procedure
    .input(z.object({ account_id: z.uuid(), client_order_id: z.string() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositions: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(z.array(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositions: t.procedure
    .input(z.object({ account_id: z.uuid(), cancel_orders: z.boolean().exactOptional() }))
    .output(z.array(PositionClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(z.object({ account_id: z.uuid(), symbol_or_asset_id: z.string() }))
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        symbol_or_asset_id: z.string(),
        qty: z.string().exactOptional(),
        percentage: z.string().exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        symbol_or_contract_id: z.uuid(),
        body: DoNotExerciseRequestSchema,
      }),
    )
    .output(DoNotExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        symbol_or_contract_id: z.uuid(),
        commission: z
          .string()
          .meta({
            description: 'The commission you want to collect from the user. (notional amount)',
            examples: ['0.25'],
          })
          .exactOptional(),
        qty: z
          .string()
          .meta({
            description:
              'The number of contracts to exercise. If not provided, all contracts will be exercised.',
            examples: ['1'],
          })
          .exactOptional(),
      }),
    )
    .output(ExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(z.object({ account_id: z.uuid() }))
    .output(z.array(WatchlistWithoutAssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        name: z.string().meta({ description: 'The watchlist name' }),
        symbols: z
          .array(z.string().meta({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }))
          .meta({
            description:
              'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          }),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        watchlist_id: z.uuid(),
        name: z.string().meta({ description: 'The watchlist name' }),
        symbols: z
          .array(z.string().meta({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }))
          .meta({
            description:
              'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          }),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        watchlist_id: z.uuid(),
        symbol: z
          .string()
          .meta({
            description:
              'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          })
          .exactOptional(),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol: t.procedure
    .input(z.object({ account_id: z.string(), watchlist_id: z.string(), symbol: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgerIdBalances: t.procedure
    .input(
      z.object({
        ledger_id: z.string(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        activity_amount: z
          .string()
          .meta({
            description:
              'The number of transactions related to the ledger during the specified date range ',
          })
          .exactOptional(),
        ending_balance: z
          .string()
          .meta({ description: 'Ledger balance at the end of the date range' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ledger ID' }).exactOptional(),
        ledger_name: z.string().meta({ description: 'The ledger name' }).exactOptional(),
        ledger_no: z.string().meta({ description: 'The ledger account number' }).exactOptional(),
        starting_balance: z
          .string()
          .meta({ description: 'Ledger balance at the beginning of the date range' })
          .exactOptional(),
        transactions: z.array(TransactionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgers: t.procedure.output(z.array(JITLedgerAccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitLimits: t.procedure.output(DailyTradingLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitReports: t.procedure
    .input(
      z.object({
        report_type: JITReportTypeSchema,
        system_date: z.iso.date(),
        asset_class: z.enum(['us_equity', 'crypto']).exactOptional(),
        response_type: z.enum(['inline', 'download_url']).default('inline').exactOptional(),
      }),
    )
    .output(JITReportDownloadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsFeesEstimate: t.procedure
    .input(
      z.object({
        asset: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        to_address: z.string().exactOptional(),
        amount: z.string().exactOptional(),
      }),
    )
    .output(z.object({ fee: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsTravelRuleVasps: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        emailDomain: z.string().exactOptional(),
        chainalysisName: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        per_page: z.int().min(1).max(100).default(10).exactOptional(),
        order: z
          .string()
          .regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)
          .default('name:ASC')
          .meta({ examples: ['name:ASC'] })
          .exactOptional(),
        includeSubsidiaryVASPs: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SearchVASPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
