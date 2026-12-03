import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          query: v.string(),
          created_after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          status: v.string(),
          sort: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
          entities: v.picklist([
            'agreements',
            'contact',
            'disclosures',
            'documents',
            'identity',
            'trading_configurations',
            'trusted_contact',
          ]),
        }),
      ),
    )
    .output(v.array(AccountExtendedSchema))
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
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        agreements: v.optional(
          v.pipe(
            v.array(AgreementSchema),
            v.description(
              'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
            ),
          ),
        ),
        allow_instant_ach: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
            ),
          ),
        ),
        beneficiaries: v.optional(v.array(BeneficiarySchema)),
        cash_interest: v.optional(AccountCashInterestPatchSchema),
        contact: v.optional(ContactSchema),
        disclosures: v.optional(DisclosuresSchema),
        drip: v.optional(AccountDRIPRequestSchema),
        enabled_assets: v.optional(
          v.pipe(
            v.array(EnabledAssetClassSchema),
            v.description(
              'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
            ),
          ),
        ),
        fpsl: v.optional(AccountFPSLPatchSchema),
        identity: v.optional(IdentitySchema),
        primary_account_holder_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
            ),
          ),
        ),
        trusted_contact: v.optional(TrustedContactSchema),
      }),
    )
    .output(AccountExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        statuses: v.optional(v.string()),
      }),
    )
    .output(v.array(ACHRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdAchRelationships: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account_owner_name: v.pipe(v.string(), v.minCodePoints(1)),
        bank_account_number: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('In sandbox, this still must be a valid format'),
        ),
        bank_account_type: v.pipe(
          v.picklist(['CHECKING', 'SAVINGS']),
          v.description('Must be `CHECKING` or `SAVINGS`'),
        ),
        bank_routing_number: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('In sandbox, this still must be a valid format'),
        ),
        instant: v.optional(v.boolean()),
        nickname: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        processor_token: v.optional(
          v.pipe(
            v.string(),
            v.description('If using Plaid, you can specify a Plaid processor token here '),
          ),
        ),
      }),
    )
    .output(ACHRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ach_relationship_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdActionsClose: t.procedure
    .input(v.object({ account_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCip: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(CIPInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCip: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        document: v.optional(CIPDocumentSchema),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('ID of this CIPInfo'),
          ),
        ),
        identity: v.optional(CIPIdentitySchema),
        kyc: v.optional(CIPKYCSchema),
        photo: v.optional(CIPPhotoSchema),
        provider_name: v.optional(
          v.pipe(
            v.array(CIPProviderSchema),
            v.description('List of KYC providers this information came from'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        watchlist: v.optional(CIPWatchlistSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocuments: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'account_application',
              'account_statement',
              'crypto_account_statement',
              'options_application',
              'tax_statement',
              'trade_confirmation_json',
              'trade_confirmation',
            ]),
            v.metadata({ examples: ['account_statement'] }),
          ),
        ),
      }),
    )
    .output(v.array(AccountDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsDocumentIdDownload: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdDocumentsUpload: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.array(OwnerDocumentUploadRequestSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownload: t.procedure
    .input(v.object({ account_id: v.string(), document_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdOnfidoSdk: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        outcome: OnfidoSDKOutcomeSchema,
        reason: v.optional(
          v.pipe(v.string(), v.description('Any additional information related to the outcome')),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'The SDK token associated with the SDK flow you are updating the outcome for',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdOnfidoSdkTokens: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        referrer: v.optional(v.string()),
        platform: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ token: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdOptionsApproval: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        level: v.optional(
          v.pipe(
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
      }),
    )
    .output(OptionsApprovalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(
          v.pipe(v.picklist(['ACTIVE', 'INACTIVE']), v.metadata({ examples: ['ACTIVE'] })),
        ),
        bank_name: v.optional(v.string()),
      }),
    )
    .output(v.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdRecipientBanks: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account_number: v.string(),
        bank_code: v.pipe(v.string(), v.description('9-Digit ABA RTN (Routing Number) or BIC')),
        bank_code_type: v.pipe(
          v.picklist(['ABA', 'BIC']),
          v.description('ABA (Domestic) or BIC (International)'),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('Only for international banks, ie if bank_code_type = BIC'),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('Only for international banks, ie if bank_code_type = BIC'),
          ),
        ),
        extra_fields: v.optional(BankAdditionalFieldsSchema),
        name: v.pipe(v.string(), v.description('Name of recipient bank')),
        postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
            ),
          ),
        ),
        state_province: v.optional(
          v.pipe(
            v.string(),
            v.description('Only for international banks, ie if bank_code_type = BIC'),
          ),
        ),
        street_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Only for international banks, ie if bank_code_type = BIC'),
          ),
        ),
      }),
    )
    .output(BankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdRecipientBanksBankId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bank_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackMint: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        client_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
            ),
          ),
        ),
        client_external_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        network: v.optional(TokenizationNetworkSchema),
        tokenization_request_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the tokenization request'),
        ),
        tx_hash: v.pipe(
          v.string(),
          v.description('Transaction hash of the completed request on the blockchain'),
        ),
        wallet_address: v.optional(
          v.pipe(v.string(), v.description('The wallet address to receive the tokenized asset')),
        ),
      }),
    )
    .output(TokenizationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationCallbackRedeem: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        client_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
            ),
          ),
        ),
        client_external_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        issuer_request_id: v.pipe(
          v.string(),
          v.description('Unique identifier of the redemption request set by the issuer'),
        ),
        network: TokenizationNetworkSchema,
        qty: v.pipe(
          v.string(),
          v.description('The quantity to convert into the underlying asset. It can be fractional.'),
        ),
        token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
        tx_hash: v.pipe(
          v.string(),
          v.description('Transaction hash of the completed request on the blockchain'),
        ),
        underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
        wallet_address: v.pipe(
          v.string(),
          v.description('The address where the redeemed tokens were originally held'),
        ),
      }),
    )
    .output(TokenizationRedeemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTokenizationMint: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        client_request_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
            ),
          ),
        ),
        issuer: TokenizationIssuerSchema,
        network: TokenizationNetworkSchema,
        qty: v.pipe(
          v.string(),
          v.description(
            'The underlying quantity to convert into the tokenized asset. It can be fractional.',
          ),
        ),
        underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
        wallet_address: v.pipe(
          v.string(),
          v.description('The wallet address to receive the tokenized asset'),
        ),
      }),
    )
    .output(TokenizationMintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequests: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        type: v.optional(v.picklist(['mint', 'redeem'])),
        status: v.optional(v.picklist(['pending', 'rejected', 'completed'])),
        underlying_symbol: v.optional(v.string()),
        issuer: v.optional(TokenizationIssuerSchema),
        network: v.optional(TokenizationNetworkSchema),
        after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        ),
      }),
    )
    .output(v.array(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tokenization_request_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByClientRequestId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        client_request_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['ap-request-2025-11-04-001'] }),
        ),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        issuer_request_id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEF123'] })),
      }),
    )
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTransfers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        direction: v.optional(v.picklist(['INCOMING', 'OUTGOING'])),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(TransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTransfers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        additional_information: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Additional details for when type = `wire`'),
          ),
        ),
        amount: v.pipe(v.string(), v.description('Must be > 0.00')),
        bank_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
            ),
          ),
        ),
        direction: TransferDirectionSchema,
        fee_payment_method: v.optional(FeePaymentMethodSchema),
        ira: v.optional(TransferIRASchema),
        relationship_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
            ),
          ),
        ),
        transfer_type: TransferTypeSchema,
      }),
    )
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTransfersTransferId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        transfer_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWallets: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        asset: v.optional(v.string()),
        chain: v.optional(v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])),
        network: v.optional(v.picklist(['ethereum', 'solana'])),
      }),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsTransfers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: v.pipe(v.string(), v.description('The destination wallet address')),
        amount: v.pipe(
          v.string(),
          v.description(
            "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
          ),
        ),
        asset: v.string(),
        chain: v.optional(
          v.pipe(
            v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
            v.description(
              'Optional chain identifier. The blockchain network used for the withdrawal.',
            ),
          ),
        ),
      }),
    )
    .output(CryptoTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsTransfersTransferId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        transfer_id: v.string(),
      }),
    )
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WhitelistedAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWalletsWhitelists: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: v.optional(v.pipe(v.string(), v.description('The address to be whitelisted'))),
        asset: v.optional(
          v.pipe(
            v.string(),
            v.description('Symbol of underlying asset for the whitelisted address'),
          ),
        ),
        chain: v.optional(
          v.pipe(
            v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
            v.description(
              'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
            ),
          ),
        ),
        travel_rule_info: v.optional(TravelRuleInfoSchema),
      }),
    )
    .output(WhitelistedAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        whitelisted_address_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        whitelisted_address_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        travel_rule_info: TravelRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivities: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        activity_types: v.optional(v.array(ActivityTypeFilterSchema)),
        category: v.optional(v.picklist(['trade_activity', 'non_trade_activity'])),
        order_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsActivitiesActivityType: t.procedure
    .input(
      v.object({
        activity_type: ActivityTypeFilterSchema,
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        order_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page_token: v.optional(v.string()),
      }),
    )
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIraExcessContributions: t.procedure
    .output(v.array(OvercontributedIRAAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsOptionsApprovals: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
          ),
        ),
        requested_level: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        approved_level: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        status: v.optional(OptionsApprovalStatusSchema),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          1000,
        ),
        page_token: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MA=='] }))),
      }),
    )
    .output(OptionsApprovalsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsPositions: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(
      v.partial(
        v.object({
          as_of: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          positions: v.object({}),
        }),
      ),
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
      v.object({
        status: v.pipe(
          v.optional(v.picklist(['active', 'inactive', 'all']), 'all'),
          v.metadata({ examples: ['all'] }),
        ),
        asset_class: v.pipe(
          v.optional(v.picklist(['us_equity', 'crypto']), 'us_equity'),
          v.metadata({ examples: ['us_equity'] }),
        ),
        attributes: v.pipe(
          v.optional(
            v.array(
              v.picklist([
                'ptp_no_exception',
                'ptp_with_exception',
                'ipo',
                'has_options',
                'options_late_close',
                'fractional_eh_enabled',
                'overnight_tradable',
                'overnight_halted',
              ]),
            ),
            [],
          ),
          v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
        ),
      }),
    )
    .output(v.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsSymbolOrAssetId: t.procedure
    .input(v.object({ symbol_or_asset_id: v.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsEntryRequirements: t.procedure
    .input(v.object({ symbols: v.string() }))
    .output(v.array(AssetEntryRequirementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsCorporates: t.procedure
    .input(
      v.partial(
        v.object({
          bond_status: BondStatusSchema,
          isins: v.string(),
          cusips: v.string(),
          tickers: v.string(),
        }),
      ),
    )
    .output(UsCorporatesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsFixedIncomeUsTreasuries: t.procedure
    .input(
      v.partial(
        v.object({
          subtype: TreasurySubtypeSchema,
          bond_status: BondStatusSchema,
          cusips: v.string(),
          isins: v.string(),
        }),
      ),
    )
    .output(UsTreasuriesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Calendar: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          date_type: v.picklist(['TRADING', 'SETTLEMENT']),
        }),
      ),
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
      v.object({
        ca_types: v.string(),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        symbol: v.optional(v.string()),
        cusip: v.optional(v.string()),
        date_type: v.optional(
          v.picklist(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
        ),
      }),
    )
    .output(v.array(AnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CorporateActionsAnnouncementsId: t.procedure
    .input(v.object({ id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountryInfo: t.procedure.output(CountryInfosSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EventsAccountsStatus: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          since_id: v.pipe(v.number(), v.integer()),
          until_id: v.pipe(v.number(), v.integer()),
          since_ulid: v.pipe(v.string(), v.ulid()),
          until_ulid: v.pipe(v.string(), v.ulid()),
          id: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsJournalsStatus: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          since_id: v.pipe(v.number(), v.integer()),
          until_id: v.pipe(v.number(), v.integer()),
          since_ulid: v.pipe(v.string(), v.ulid()),
          until_ulid: v.pipe(v.string(), v.ulid()),
          id: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsNta: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          since_id: v.pipe(v.number(), v.integer()),
          until_id: v.pipe(v.number(), v.integer()),
          since_ulid: v.pipe(v.string(), v.ulid()),
          until_ulid: v.pipe(v.string(), v.ulid()),
          include_preprocessing: v.boolean(),
          group_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsTransfersStatus: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          since_id: v.pipe(v.number(), v.integer()),
          until_id: v.pipe(v.number(), v.integer()),
          since_ulid: v.pipe(v.string(), v.ulid()),
          until_ulid: v.pipe(v.string(), v.ulid()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslAnalyticsAccountIdLoans: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(FPSLAnalyticsLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslLoans: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page_token: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
      }),
    )
    .output(ListFPSLLoansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FpslTiers: t.procedure.output(v.array(FPSLTierSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFunding: t.procedure
    .input(
      v.partial(
        v.object({
          sort_by: ListSortBySchema,
          sort_order: SortOrderSchema,
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(1)),
          system_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          deadline: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          status: InstantFundingStatusSchema,
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(v.array(InstantFundingSchema))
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
    .input(v.object({ instant_funding_id: v.string() }))
    .output(InstantFundingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InstantFundingInstantFundingId: t.procedure
    .input(v.object({ instant_funding_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingLimits: t.procedure.output(CorrespondentLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InstantFundingLimitsAccounts: t.procedure
    .input(v.object({ account_numbers: v.array(v.string()) }))
    .output(v.array(AccountLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingReports: t.procedure
    .input(
      v.partial(
        v.object({
          report_type: v.picklist(['summary', 'detail']),
          system_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(v.array(ReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InstantFundingSettlements: t.procedure
    .input(v.partial(v.object({ statuses: v.string() })))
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
    .input(
      v.object({
        settlement_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Ipos: t.procedure
    .input(
      v.object({
        availability: v.optional(v.picklist(['available', 'not_available', 'closed'])),
        ticker: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        page_token: v.optional(v.string()),
      }),
    )
    .output(IPOOfferingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IposOfferingReference: t.procedure
    .input(v.object({ offering_reference: v.string() }))
    .output(IPOOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JitSettlements: t.procedure
    .input(v.partial(v.object({ statuses: v.string() })))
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
    .input(
      v.object({
        settlement_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SettlementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Journals: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          status: JournalStatusSchema,
          entry_type: v.picklist(['JNLC', 'JNLS']),
          to_account: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          from_account: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(JournalSchema))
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
    .input(
      v.object({
        journal_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(JournalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalsJournalId: t.procedure
    .input(
      v.object({
        journal_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsBatch: t.procedure
    .input(BatchJournalRequestSchema)
    .output(v.array(BatchJournalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalsReverseBatch: t.procedure
    .input(ReverseBatchJournalRequestSchema)
    .output(v.array(JNLCSchema))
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
      v.object({
        client_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        response_type: v.optional(
          v.pipe(v.picklist(['code', 'token']), v.metadata({ examples: ['token'] })),
        ),
        redirect_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://example.com/authorize'] })),
        ),
        scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['general'] }))),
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
      v.partial(
        v.object({
          underlying_symbols: v.string(),
          show_deliverables: v.boolean(),
          status: v.picklist(['active', 'inactive']),
          expiration_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expiration_date_gte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expiration_date_lte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          root_symbol: v.string(),
          type: v.picklist(['call', 'put']),
          style: v.picklist(['american', 'european']),
          strike_price_gte: v.number(),
          strike_price_lte: v.number(),
          page_token: v.pipe(v.string(), v.metadata({ examples: ['MA=='] })),
          limit: v.pipe(v.number(), v.integer()),
          ppind: v.boolean(),
        }),
      ),
    )
    .output(
      v.object({
        next_page_token: v.optional(NextPageTokenSchema),
        option_contracts: v.array(OptionContractSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OptionsContractsSymbolOrId: t.procedure
    .input(v.object({ symbol_or_id: v.string() }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfolios: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          symbol: v.string(),
          portfolio_id: v.string(),
          status: v.picklist(['active', 'inactive', 'needs_adjustment']),
        }),
      ),
    )
    .output(v.array(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingPortfolios: t.procedure
    .input(
      v.partial(
        v.object({
          cooldown_days: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
            ),
          ),
          description: v.pipe(v.string(), v.description('Text to describe portfolio')),
          name: v.pipe(v.string(), v.description('Name of portfolio')),
          rebalance_conditions: v.pipe(
            v.array(RebalancingConditionsSchema),
            v.description('Rebalancing conditions for portfolio'),
          ),
          weights: v.pipe(
            v.array(PortfolioWeightRequestSchema),
            v.description(
              'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
            ),
          ),
        }),
      ),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(v.object({ portfolio_id: v.string() }))
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(v.object({ portfolio_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1RebalancingPortfoliosPortfolioId: t.procedure
    .input(
      v.object({
        portfolio_id: v.string(),
        cooldown_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Used to update portfolio cooldown days.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Used to update portfolio description.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Used to update portfolio name.'))),
        rebalance_conditions: v.optional(
          v.pipe(
            v.array(RebalancingConditionsSchema),
            v.description(
              "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
            ),
          ),
        ),
        weights: v.optional(
          v.pipe(
            v.array(PortfolioWeightRequestSchema),
            v.description('Used to update portfolio weights.'),
          ),
        ),
      }),
    )
    .output(PortfolioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRuns: t.procedure
    .input(
      v.object({
        account_id: v.optional(v.string()),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
        page_token: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000000),
            ),
            0,
          ),
          v.metadata({ examples: [100] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            100,
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(
      v.object({
        next_page_token: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
          ),
          v.metadata({ examples: [100] }),
        ),
        runs: v.pipe(
          v.array(PortfolioRunSchema),
          v.metadata({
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
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingRuns: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The account to create the run for.'),
        ),
        amount: v.optional(
          v.pipe(
            v.nullable(v.union([v.string(), v.number()])),
            v.description(
              'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['full_rebalance', 'invest_cash']),
          v.description('The kind of rebalance run to create.'),
        ),
        weights: v.optional(
          v.pipe(
            v.array(PortfolioWeightRequestSchema),
            v.description(
              "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingRunsRunId: t.procedure
    .input(v.object({ run_id: v.string() }))
    .output(PortfolioRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingRunsRunId: t.procedure.input(v.object({ run_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RebalancingSubscriptions: t.procedure
    .input(
      v.object({
        account_id: v.optional(v.string()),
        portfolio_id: v.optional(v.string()),
        page_token: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000000),
            ),
            0,
          ),
          v.metadata({ examples: [100] }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            100,
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(
      v.object({
        next_page_token: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
          ),
          v.metadata({ examples: [100] }),
        ),
        subscriptions: v.array(PortfolioSubscriptionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RebalancingSubscriptions: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
            ),
          ),
        ),
        portfolio_id: v.optional(
          v.pipe(v.string(), v.description('Portfolio ID. Portfolio must be active')),
        ),
        trade_marker: v.pipe(
          v.optional(TradeMarkerSchema, 'discretionary'),
          v.description(
            "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
          ),
        ),
      }),
    )
    .output(PortfolioSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscription_id: v.string() }))
    .output(PortfolioSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RebalancingSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscription_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodAggregatePositions: t.procedure
    .input(
      v.object({
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        symbols: v.optional(v.string()),
        firm_accounts: v.optional(v.string()),
      }),
    )
    .output(v.array(AggregatePositionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodCashInterest: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          1000,
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(EoDCashInterestReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingEodPositions: t.procedure
    .input(
      v.partial(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          asset: v.string(),
          asof: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          page_token: v.pipe(v.string(), v.metadata({ examples: ['MA=='] })),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          asof: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The date of the snapshot in the 'YYYY-MM-DD' format."),
          ),
          next_page_token: NextPageTokenSchema,
          positions: v.pipe(
            v.record(v.string(), v.array(PositionSchema)),
            v.description('A detailed map of account IDs to their respective positions.'),
          ),
        }),
      ),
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
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TradeAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdAccountConfigurations: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        disable_overnight_trading: v.optional(
          v.pipe(v.boolean(), v.description('If true, overnight trading is disabled.')),
        ),
        fractional_trading: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, account is able to participate in fractional trading'),
          ),
        ),
        max_margin_multiplier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
            ),
          ),
        ),
        max_options_trading_level: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
            ),
          ),
        ),
        no_shorting: v.optional(
          v.pipe(v.boolean(), v.description('If true, account becomes long-only mode.')),
        ),
        ptp_no_exception_entry: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
            ),
          ),
        ),
        suspend_trade: v.optional(
          v.pipe(v.boolean(), v.description('If true, new orders are blocked.')),
        ),
        trade_confirm_email: v.optional(
          v.pipe(
            v.picklist(['all', 'none']),
            v.description('all or none. If none, emails for order fills are not sent.'),
          ),
        ),
      }),
    )
    .output(AccountConfigurationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdAccountPortfolioHistory: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7D', '4W', '1M', '1A'] }))),
        timeframe: v.optional(PortfolioHistoryTimeframeSchema),
        intraday_reporting: v.optional(
          v.picklist(['market_hours', 'extended_hours', 'continuous']),
          'market_hours',
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
        ),
        pnl_reset: v.optional(v.picklist(['no_reset', 'per_day']), 'per_day'),
        end: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
        ),
        extended_hours: v.optional(v.string()),
        cashflow_types: v.optional(v.string()),
      }),
    )
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdLimits: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountTradingLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.picklist(['open', 'closed', 'all'])),
        limit: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [500] }))),
        asset_class: v.optional(v.array(v.picklist(['us_equity', 'us_option', 'crypto', 'all']))),
        after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
          ),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
        ),
        nested: v.optional(v.boolean()),
        symbols: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AAPL,TSLA,MSFT'] }))),
        qty_above: v.optional(v.string()),
        qty_below: v.optional(v.string()),
        subtag: v.optional(v.string()),
      }),
    )
    .output(v.array(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        advanced_instructions: v.optional(AdvancedInstructionsSchema),
        client_order_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
            ),
            v.metadata({ examples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'] }),
          ),
        ),
        commission: v.optional(
          v.pipe(
            v.string(),
            v.description('The commission you want to collect from the user.'),
            v.metadata({ examples: ['1.0'] }),
          ),
        ),
        commission_bps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
            ),
            v.metadata({ examples: ['10'], deprecated: true }),
          ),
        ),
        commission_type: v.optional(CommissionTypeSchema),
        extended_hours: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        instructions: v.optional(v.string()),
        legs: v.optional(
          v.pipe(
            v.pipe(v.array(MLegOrderLegSchema), v.maxLength(4)),
            v.description('list of order legs (<= 4)'),
          ),
        ),
        limit_price: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
            ),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        notional: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
        ),
        order_class: v.optional(OrderClassSchema),
        position_intent: v.optional(PositionIntentSchema),
        qty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
            ),
            v.metadata({ examples: ['4.124'] }),
          ),
        ),
        side: v.optional(OrderSideSchema),
        source: v.optional(v.string()),
        stop_loss: v.optional(
          v.pipe(
            v.partial(
              v.object({
                limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
                stop_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
              }),
            ),
            v.description('Takes in a string/number values for stop_price and limit_price'),
          ),
        ),
        stop_price: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if type is stop or stop_limit'),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        subtag: v.optional(v.string()),
        swap_fee_bps: v.optional(v.string()),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
            ),
            v.metadata({ examples: ['AAPL'] }),
          ),
        ),
        take_profit: v.optional(
          v.pipe(
            v.partial(
              v.object({ limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })) }),
            ),
            v.description('Takes in a string/number value for limit_price'),
          ),
        ),
        time_in_force: TimeInForceSchema,
        trail_percent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If type is trailing_stop, then one of trail_price or trail_percent is required',
            ),
            v.metadata({ examples: ['5.0'] }),
          ),
        ),
        trail_price: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If type is trailing_stop, then one of trail_price or trail_percent is required',
            ),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        type: OrderTypeSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrders: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(OrderClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TradingAccountsAccountIdOrdersOrderId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        advanced_instructions: v.optional(AdvancedInstructionsSchema),
        client_order_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
            ),
            v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
          ),
        ),
        limit_price: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
            ),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        notional: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
            ),
            v.metadata({ examples: ['750'] }),
          ),
        ),
        qty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
            ),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        stop_price: v.optional(
          v.pipe(
            v.string(),
            v.description("Required if original order's `type` field was stop or stop_limit"),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
        time_in_force: v.optional(TimeInForceSchema),
        trail: v.optional(
          v.pipe(
            v.string(),
            v.description('The new value of the trail_price or trail_percent'),
            v.metadata({ examples: ['3.14'] }),
          ),
        ),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdOrdersEstimation: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        notional: v.optional(v.string()),
        side: v.optional(OrderSideSchema),
        swap_fee_bps: v.optional(v.pipe(v.number(), v.integer())),
        symbol: v.optional(v.string()),
        time_in_force: v.optional(TimeInForceSchema),
        type: v.optional(OrderTypeSchema),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdOrdersByClientOrderId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        client_order_id: v.string(),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositions: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositions: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cancel_orders: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PositionClosedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol_or_asset_id: v.string(),
      }),
    )
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol_or_asset_id: v.string(),
        qty: v.optional(v.string()),
        percentage: v.optional(v.string()),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: DoNotExerciseRequestSchema,
      }),
    )
    .output(DoNotExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol_or_contract_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        commission: v.optional(
          v.pipe(
            v.string(),
            v.description('The commission you want to collect from the user. (notional amount)'),
            v.metadata({ examples: ['0.25'] }),
          ),
        ),
        qty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of contracts to exercise. If not provided, all contracts will be exercised.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(ExerciseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(WatchlistWithoutAssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlists: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('The watchlist name')),
        symbols: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }),
            ),
          ),
          v.description(
            'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          ),
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('The watchlist name')),
        symbols: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }),
            ),
          ),
          v.description(
            'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
          ),
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            ),
          ),
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlist_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol: t.procedure
    .input(v.object({ account_id: v.string(), watchlist_id: v.string(), symbol: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgerIdBalances: t.procedure
    .input(
      v.object({
        ledger_id: v.string(),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          activity_amount: v.pipe(
            v.string(),
            v.description(
              'The number of transactions related to the ledger during the specified date range ',
            ),
          ),
          ending_balance: v.pipe(
            v.string(),
            v.description('Ledger balance at the end of the date range'),
          ),
          id: v.pipe(v.string(), v.description('The ledger ID')),
          ledger_name: v.pipe(v.string(), v.description('The ledger name')),
          ledger_no: v.pipe(v.string(), v.description('The ledger account number')),
          starting_balance: v.pipe(
            v.string(),
            v.description('Ledger balance at the beginning of the date range'),
          ),
          transactions: v.array(TransactionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersJitLedgers: t.procedure.output(v.array(JITLedgerAccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitLimits: t.procedure.output(DailyTradingLimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersJitReports: t.procedure
    .input(
      v.object({
        report_type: JITReportTypeSchema,
        system_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        asset_class: v.optional(v.picklist(['us_equity', 'crypto'])),
        response_type: v.optional(v.picklist(['inline', 'download_url']), 'inline'),
      }),
    )
    .output(JITReportDownloadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsFeesEstimate: t.procedure
    .input(
      v.partial(
        v.object({
          asset: v.string(),
          from_address: v.string(),
          to_address: v.string(),
          amount: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ fee: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WalletsTravelRuleVasps: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        emailDomain: v.optional(v.string()),
        chainalysisName: v.optional(v.string()),
        fields: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        order: v.pipe(
          v.optional(
            v.pipe(v.string(), v.regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)),
            'name:ASC',
          ),
          v.metadata({ examples: ['name:ASC'] }),
        ),
        includeSubsidiaryVASPs: v.optional(v.boolean(), false),
      }),
    )
    .output(SearchVASPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
