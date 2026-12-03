import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ACHRelationshipSchema,
  AcatsContraAccountDetailsSchema,
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsInitiateTransferDetailsSchema,
  AcatsInitiateTransferResponseSchema,
  AcatsListAssetsResponseSchema,
  AcatsListContraBrokersResponseSchema,
  AcatsListTransfersResponseSchema,
  AcatsPageTokenSchema,
  AcatsSortDirectionSchema,
  AcatsTimestampSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferSchema,
  AcatsTransferStatusSchema,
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
  BatchCreateFundingWalletRequestSchema,
  BatchCreateFundingWalletResponseSchema,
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
  ClockRespSchema,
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
  DemoFundingTransferSchema,
  DisclosuresSchema,
  DoNotExerciseResponseSchema,
  EnabledAssetClassSchema,
  EoDCashInterestReportResponseSchema,
  ExerciseResponseSchema,
  FPSLAnalyticsLoansResponseSchema,
  FPSLTierSchema,
  FeePaymentMethodSchema,
  FundingDetailPaymentTypeSchema,
  FundingWalletRecipientBankSchema,
  FundingWalletSchema,
  FundingWalletTransferSchema,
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
  ListTransfersResponseSchema,
  MLegOrderLegSchema,
  MarketSchema,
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
  PortfolioHistorySchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioRunSchema,
  PortfolioSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightRequestSchema,
  PositionClosedResponseSchema,
  PositionIntentSchema,
  PositionSchema,
  PublicCalendarRespSchema,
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
} from './components'

export const contract = {
  getV1betaAccountsAccountIdFundingWallet: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts/{account_id}/funding_wallet',
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet',
      description:
        'Returns the funding wallet for the specified account. Responds with 404 if the account has not been onboarded to funding wallets or a wallet has not been created.',
      successDescription: 'funding wallet',
    })
    .input(type({ account_id: type('string') }))
    .output(FundingWalletSchema),
  postV1betaAccountsAccountIdFundingWallet: oc
    .route({
      method: 'POST',
      path: '/v1beta/accounts/{account_id}/funding_wallet',
      tags: ['Funding Wallets'],
      summary: 'Creates a funding wallet',
      description:
        'Creates a funding wallet for the specified account. The request is rejected if the account already has a funding wallet.',
      successDescription: 'funding wallet',
    })
    .input(type({ account_id: type('string') }))
    .output(FundingWalletSchema),
  getV1betaAccountsAccountIdFundingWalletFundingDetails: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts/{account_id}/funding_wallet/funding_details',
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding details',
      description:
        'Returns a list of funding details if it exists. Query parameters must be passed to create a new funding details object if none exist.',
      successDescription: 'list of wallets',
    })
    .input(
      type({
        account_id: type('string'),
        'payment_type?': FundingDetailPaymentTypeSchema,
        'currency?': type('string'),
      }),
    )
    .output(type('unknown')),
  getV1betaAccountsAccountIdFundingWalletRecipientBank: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
      tags: ['Funding Wallets'],
      summary: 'Retrieve recipient bank',
      description:
        "Returns the recipient bank registered against the specified account's funding wallet. Responds with 404 if no recipient bank has been registered for the account.",
      successDescription: 'recipient bank',
    })
    .input(type({ account_id: type('string') })),
  postV1betaAccountsAccountIdFundingWalletRecipientBank: oc
    .route({
      method: 'POST',
      path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
      tags: ['Funding Wallets'],
      summary: 'Create a recipient bank',
      description:
        'Creates a new recipient bank. Returns the new recipient bank entity on success. entity.',
      successDescription: 'Success.',
    })
    .input(
      type({
        account_id: type('string'),
        account_number: type('string').describe('Bank account number.'),
        'account_type?': type("'checking' | 'savings'").describe('Bank account type.'),
        'bank_account_holder_name?': type('string').describe("Bank account holder's name."),
        bank_country: type('string').describe(
          "Two-letter code for the country in which the beneficiary's bank account is held.",
        ),
        bank_name: type('string'),
        'bic_swift?': type('string').describe('BIC/SWIFT code'),
        city: type('string').describe('City'),
        currency: type('string').describe(
          "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
        ),
        'iban?': type('string').describe('IBAN code'),
        'postal_code?': type('string').describe('Postal code'),
        'routing_code?': type('string').describe(
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
        ),
        'routing_code_type?': type(
          "'sort_code' | 'aba' | 'bsb_code' | 'institution_no' | 'bank_code' | 'branch_code' | 'clabe' | 'cnaps' | 'ifsc'",
        ).describe(
          'Local payment routing system. If supplied, routing_code should also be supplied.',
        ),
        'state_or_province?': type('string').describe('State or province.'),
        street_address: type('string').describe('First line of address.'),
      }),
    )
    .output(FundingWalletRecipientBankSchema),
  deleteV1betaAccountsAccountIdFundingWalletRecipientBank: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
      tags: ['Funding Wallets'],
      summary: 'Delete a recipient bank',
      description: 'deletes a recipient bank.',
      successDescription: 'recipient bank',
    })
    .input(type({ account_id: type('string') })),
  getV1betaAccountsAccountIdFundingWalletTransfers: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts/{account_id}/funding_wallet/transfers',
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet transfers',
      description:
        'Returns all funding wallet transfers (deposits and withdrawals) associated with the specified account.',
      successDescription: 'transfers',
    })
    .input(type({ account_id: type('string') }))
    .output(ListTransfersResponseSchema),
  getV1betaAccountsAccountIdFundingWalletTransfersTransferId: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts/{account_id}/funding_wallet/transfers/{transfer_id}',
      tags: ['Funding Wallets'],
      summary: 'Retrieve funding wallet transfer by ID',
      description:
        'Returns a single funding wallet transfer for the specified account by `transfer_id`. Responds with 404 if no matching transfer exists for the account.',
      successDescription: 'transfer response if found',
    })
    .input(type({ account_id: type('string'), transfer_id: type('string') }))
    .output(FundingWalletTransferSchema),
  postV1betaAccountsAccountIdFundingWalletWithdrawal: oc
    .route({
      method: 'POST',
      path: '/v1beta/accounts/{account_id}/funding_wallet/withdrawal',
      tags: ['Funding Wallets'],
      summary: 'Create a withdrawal',
      description: 'Creates a withdrawal',
      successDescription: 'Transfer',
    })
    .input(
      type({
        account_id: type('string'),
        'desired_currency?': type('string'),
        'fee_inclusive?': type('boolean').describe(
          "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
        ),
        'payment_type?': FundingDetailPaymentTypeSchema,
        'usd_amount?': type('string'),
      }),
    )
    .output(FundingWalletTransferSchema),
  postV1betaAccountsFundingWallet: oc
    .route({
      method: 'POST',
      path: '/v1beta/accounts/funding_wallet',
      tags: ['Funding Wallets'],
      summary: 'Batch create funding wallets',
      description:
        'Creates funding wallets for a list of accounts in a single request. Every `account_id` in the request must belong to your firm, and the request is rejected if a funding wallet already exists for any of the supplied accounts.',
      successDescription: 'Funding wallets',
    })
    .input(BatchCreateFundingWalletRequestSchema)
    .output(BatchCreateFundingWalletResponseSchema),
  postV1betaDemoBankingFunding: oc
    .route({
      method: 'POST',
      path: '/v1beta/demo/banking/funding',
      tags: ['Funding Wallets'],
      summary: 'Create sandbox deposit transfer',
      description:
        "Simulates an inbound deposit into an account's funding wallet for end-to-end testing of the deposit flow.\n\nThe transfer can only credit accounts that belong to your firm. Available in non-production (sandbox) environments only.",
      successDescription: 'Demo deposit funding transfer',
    })
    .input(DemoFundingTransferSchema)
    .output(DemoFundingTransferSchema),
  getV1beta1Acats: oc
    .route({
      method: 'GET',
      path: '/v1beta1/acats',
      tags: ['ACATS'],
      summary: 'List transfers',
      description:
        'List all incoming and outgoing transfers, for all accounts. The list may include transfers not initiated using this API. The list is paginated: use the `page_token` query parameter with the value returned in the response to continue listing transfers.',
    })
    .input(
      type({
        'account_number?': type('string'),
        'transfer_type?': AcatsDtccTransferTypeSchema,
        'transfer_direction?': AcatsTransferDirectionSchema,
        'transfer_status?': AcatsTransferStatusSchema,
        'dtcc_status?': AcatsDtccStatusSchema,
        'contra_broker_number?': type('string'),
        'since?': AcatsTimestampSchema,
        'until?': AcatsTimestampSchema,
        'sort_direction?': AcatsSortDirectionSchema,
        'sort_by?': type(
          "'account_number' | 'total_transfer_value' | 'created_at' | 'contra_account_number' | 'contra_broker_number' | 'external_transfer_id' | 'settled_at' | 'status' | 'transfer_type' | 'updated_at'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': AcatsPageTokenSchema,
      }),
    )
    .output(AcatsListTransfersResponseSchema),
  getV1beta1AcatsAccountId: oc
    .route({
      method: 'GET',
      path: '/v1beta1/acats/{account_id}',
      tags: ['ACATS'],
      summary: 'List transfers for an account',
      description:
        'List all incoming and outgoing transfers where the account was one of the parties. The list may include transfers not initiated using this API. By default, the response includes all transfers for the account for backwards compatibility. To paginate results, provide the `limit` query parameter and use the `page_token` value returned in the response to continue listing transfers.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': AcatsPageTokenSchema,
      }),
    )
    .output(AcatsListTransfersResponseSchema),
  postV1beta1AcatsAccountId: oc
    .route({
      method: 'POST',
      path: '/v1beta1/acats/{account_id}',
      tags: ['ACATS'],
      summary: 'Initiate an incoming transfer',
      description:
        'This endpoint allows you to create new incoming ACATS requests. We currently support full and partial transfer types, for US equities and cash. Note that after submitting a request, it might take some time for the transfer to show up on the other endpoints. Transfers are not immediately sent to DTCC, and will appear in the `PENDING` state initially.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        contra_account_details: AcatsContraAccountDetailsSchema,
        ip_address: type('string').describe(
          'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
        ),
        signed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
        ),
        transfer_details: AcatsInitiateTransferDetailsSchema,
        'validate_account_number?': type('boolean').describe(
          "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
        ),
      }),
    )
    .output(AcatsInitiateTransferResponseSchema),
  getV1beta1AcatsAccountIdAcatsId: oc
    .route({
      method: 'GET',
      path: '/v1beta1/acats/{account_id}/{acats_id}',
      tags: ['ACATS'],
      summary: 'Get transfer details',
      description:
        'Includes the same information returned by the list transfers endpoints, but for just one transfer.',
    })
    .input(type({ account_id: type('string.uuid'), acats_id: type('string.uuid') }))
    .output(AcatsTransferSchema),
  getV1beta1AcatsAccountIdAcatsIdAssets: oc
    .route({
      method: 'GET',
      path: '/v1beta1/acats/{account_id}/{acats_id}/assets',
      tags: ['ACATS'],
      summary: 'List assets for a transfer',
      description:
        'Assets are only available for partial transfers and for transfers where the deliverer has already responded with the list of assets. The asset list may change as the transfer is updated by the deliverer, all the way up until the transfer settles.',
    })
    .input(type({ account_id: type('string.uuid'), acats_id: type('string.uuid') }))
    .output(AcatsListAssetsResponseSchema),
  getV1beta1AcatsContrabrokers: oc
    .route({
      method: 'GET',
      path: '/v1beta1/acats/contrabrokers',
      tags: ['ACATS'],
      summary: 'List contra brokers',
      description:
        'This information is provided based on the latest ACATS Participant Master File, and contains the DTCC account numbers of valid contra brokers. Only participants that are either brokers or banks are returned. These numbers are the valid values for the `broker_number` property that is required for initiating transfers.',
    })
    .output(AcatsListContraBrokersResponseSchema),
  getV1beta1LogosSymbol: oc
    .route({
      method: 'GET',
      path: '/v1beta1/logos/{symbol}',
      tags: ['Logos'],
      summary: 'Get Logo',
      description:
        "Alpaca's Logo API serves uniform logo images for select stock and crypto symbols.\n\nNote: For Logo API pricing details, reach out to sales@alpaca.markets\n\nThe API response will return the raw image as a binary",
      successDescription: 'The API response will return the raw image as a binary',
    })
    .input(type({ symbol: type('string'), 'placeholder?': type('string') })),
  getV1Accounts: oc
    .route({
      method: 'GET',
      path: '/v1/accounts',
      tags: ['Accounts'],
      summary: 'Get All Accounts',
      description:
        'Retrieves the first 1000 accounts that match the query parameters.\nSorting is based on creation time.\nThe created_after/created_before query parameters can be used to paginate the results.\nTo further limit the size of the response, the entities query parameter can be used to specify which properties are included in the response.\n',
      successDescription: 'A list of accounts that match the query parameters.\n',
    })
    .input(
      type({
        'query?': type('string'),
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': type('string'),
        'sort?': type("'asc' | 'desc'"),
        'entities?': type(
          "'agreements' | 'contact' | 'disclosures' | 'documents' | 'identity' | 'trading_configurations' | 'trusted_contact'",
        ),
      }),
    )
    .output(type(AccountExtendedSchema).array()),
  postV1Accounts: oc
    .route({
      method: 'POST',
      path: '/v1/accounts',
      tags: ['Accounts'],
      summary: 'Create an Account',
      description:
        'Create an account for a new or existing account holder. Required fields, eligibility, and initial status depend on the account type, enabled assets, and your correspondent configuration. Account status changes are available through the Account Status Events stream.\n\nTo create an account for an existing holder, provide `primary_account_holder_id` instead of inline holder information. Among the documented account types, existing holders are supported for trading and IRA accounts. Donor-advised accounts instead reference an existing legal entity with `entity_id`.\n',
    })
    .input(AccountCreationRequestSchema)
    .output(AccountSchema),
  getV1AccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Get An Account by ID',
      description:
        "You can query a specific account that you submitted to Alpaca by passing into the query the account_id associated with the account you're retrieving.\n",
      successDescription:
        'Will return an AccountExtended if an account with account_id exists, otherwise will throw an error.',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(AccountExtendedSchema),
  patchV1AccountsAccountId: oc
    .route({
      method: 'PATCH',
      path: '/v1/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Update an Account',
      description:
        'This operation updates account information.\n\nIf all parameters are valid and updates have been made, it returns with status code 200. The response is the account model.',
      successDescription:
        'If all parameters are valid and updates have been made, it returns with status code 200. The response is the account model.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'agreements?': type(AgreementSchema)
          .array()
          .describe(
            'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
          ),
        'allow_instant_ach?': type('boolean').describe(
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
        ),
        'beneficiaries?': type(BeneficiarySchema).array(),
        'cash_interest?': AccountCashInterestPatchSchema,
        'contact?': ContactSchema,
        'disclosures?': DisclosuresSchema,
        'drip?': AccountDRIPRequestSchema,
        'enabled_assets?': type(EnabledAssetClassSchema)
          .array()
          .describe(
            'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
          ),
        'fpsl?': AccountFPSLPatchSchema,
        'identity?': IdentitySchema,
        'primary_account_holder_id?': type('string.uuid').describe(
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
        ),
        'trusted_contact?': TrustedContactSchema,
      }),
    )
    .output(AccountExtendedSchema),
  getV1AccountsAccountIdAchRelationships: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/ach_relationships',
      tags: ['Funding'],
      summary: 'Retrieve ACH Relationships for an account',
      description: 'Returns a list of ACH Relationships for an account',
      successDescription: 'Success',
    })
    .input(type({ account_id: type('string.uuid'), 'statuses?': type('string') }))
    .output(type(ACHRelationshipSchema).array()),
  postV1AccountsAccountIdAchRelationships: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/ach_relationships',
      tags: ['Funding'],
      summary: 'Create an ACH Relationship',
      description:
        'Create a new ACHRelationship for an account\n\nIf successful, will return 200 code with a newly created ACH Relationship entity.',
      successDescription: 'returns the newly created ACH Relationship entity.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        account_owner_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bank_account_number: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('In sandbox, this still must be a valid format'),
        bank_account_type: type("'CHECKING' | 'SAVINGS'").describe(
          'Must be `CHECKING` or `SAVINGS`',
        ),
        bank_routing_number: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('In sandbox, this still must be a valid format'),
        'instant?': type('boolean'),
        'nickname?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'processor_token?': type('string').describe(
          'If using Plaid, you can specify a Plaid processor token here ',
        ),
      }),
    )
    .output(ACHRelationshipSchema),
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{account_id}/ach_relationships/{ach_relationship_id}',
      tags: ['Funding'],
      summary: 'Delete an existing ACH relationship',
      description: 'Delete an existing ACH relationship for an account',
      successStatus: 204,
      successDescription: 'Success (No Content)',
    })
    .input(type({ account_id: type('string.uuid'), ach_relationship_id: type('string.uuid') })),
  postV1AccountsAccountIdActionsClose: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/actions/close',
      tags: ['Accounts'],
      summary: 'Close an Account',
      description:
        'This operation closes an active account. The underlying records and information of the account are not deleted by this operation.\n\n**Before closing an account, you are responsible for closing all the positions and withdrawing all the money associated with that account. Learn more in the Positions Documentation.**',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ account_id: type('string') })),
  getV1AccountsAccountIdCip: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/cip',
      tags: ['KYC'],
      summary: 'Retrieve CIP information',
      description: "You can retrieve the CIP information you've submitted for a given account.",
    })
    .input(type({ account_id: type('string') }))
    .output(CIPInfoSchema),
  postV1AccountsAccountIdCip: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/cip',
      tags: ['KYC'],
      summary: 'Upload CIP information',
      description:
        'The customer identification program (CIP) API allows you to submit the CIP results received from your KYC provider.\n\nThe minimum requirements to open an individual financial account are delimited and you must verify the true identity of the account holder at account opening:\n\nName\nDate of birth\nAddress\nIdentification number (for a U.S. citizen, a taxpayer identification number)',
    })
    .input(
      type({
        account_id: type('string'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document?': CIPDocumentSchema,
        'id?': type('string.uuid').describe('ID of this CIPInfo'),
        'identity?': CIPIdentitySchema,
        'kyc?': CIPKYCSchema,
        'photo?': CIPPhotoSchema,
        'provider_name?': type(CIPProviderSchema)
          .array()
          .describe('List of KYC providers this information came from'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'watchlist?': CIPWatchlistSchema,
      }),
    ),
  getV1AccountsAccountIdDocuments: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/documents',
      tags: ['Documents'],
      summary: 'Retrieve a List of Account Documents',
      description:
        "This endpoint allows you to query all the account document based on an account ID. You can filter by date, or type of document.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.",
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': type(
          "'account_application' | 'account_statement' | 'crypto_account_statement' | 'options_application' | 'tax_statement' | 'trade_confirmation_json' | 'trade_confirmation'",
        ),
      }),
    )
    .output(type(AccountDocumentSchema).array()),
  getV1AccountsAccountIdDocumentsDocumentIdDownload: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/documents/{document_id}/download',
      tags: ['Documents'],
      summary: 'Download an Account Document',
      description:
        "This endpoint downloads an account document based on the document ID. The document will be in PDF format.\n\nThe operation returns a pre-signed downloadable link as a redirect with HTTP status code 301 if one is found.\n\nYou can retrieve a JSON version of a monthly statement by passing in the header accept: application/json header.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.\n",
    })
    .input(type({ account_id: type('string.uuid'), document_id: type('string.uuid') })),
  postV1AccountsAccountIdDocumentsUpload: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/documents/upload',
      tags: ['Documents'],
      summary: 'Upload Owner Documents for an Existing Account',
      description:
        'Upload documents for the primary account owner of an account.\n\nDocuments are binary objects whose contents are encoded in base64. Each encoded content size is limited to 10MB if you use Alpaca for KYCaaS. If you perform your own KYC there are no document size limitations.\n\nAs a convenience, documents of type w8ben may be uploaded as a JSON object using the content_data request property. The Alpaca system will then generate a formatted W-8 BEN document for subsequent downloads.\n\nNote that these owner documents are distinct from the account documents generated by Alpaca, such as tax statements and trade confirmations.',
      successStatus: 204,
      successDescription: 'Success (No Content)',
    })
    .input(type({ account_id: type('string.uuid') })),
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownload: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/documents/w8ben/{document_id}/download',
      tags: ['Documents'],
      summary: 'Download the W8BEN document for the primary owner of an account',
      description:
        'This endpoint allows you to download a W-8 BEN document for the primary owner of an account based on the document_id passed as a path parameter. The returned document is in PDF format.\n\nFor certain individuals, a W-8 BEN form should be submitted at onboarding. If the individual is not a registered U.S. taxpayer (not subject to a W-9), the W-8 BEN form may need to be submitted. The IRS explains which individuals this applies to and provides instructions on completing the form. Every three years, in addition to the calendar year it was signed, a new W-8 BEN form must be submitted.\n\nThe form can be submitted in JSON, JSONC, PNG, JPEG or PDF. If submitting it in JSON, please see the W-8 BEN completed with the corresponding field names for the API here.\n\nNote: The dates collected on the form are in a slightly different format than how they need to be submitted via Accounts API. It is requested by the user on the form in MM-DD-YYYY, but should be submitted as YYYY-MM-DD.',
    })
    .input(type({ account_id: type('string'), document_id: type('string') })),
  patchV1AccountsAccountIdOnfidoSdk: oc
    .route({
      method: 'PATCH',
      path: '/v1/accounts/{account_id}/onfido/sdk',
      tags: ['KYC'],
      summary: 'Update the Onfido SDK Outcome',
      description:
        'This request allows you to send Alpaca the result of the Onfido SDK flow in your app. A notification of a successful outcome is required for Alpaca to continue the KYC process.',
    })
    .input(
      type({
        account_id: type('string'),
        outcome: OnfidoSDKOutcomeSchema,
        'reason?': type('string').describe('Any additional information related to the outcome'),
        token: type('string').describe(
          'The SDK token associated with the SDK flow you are updating the outcome for',
        ),
      }),
    ),
  getV1AccountsAccountIdOnfidoSdkTokens: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/onfido/sdk/tokens',
      tags: ['KYC'],
      summary: 'Retrieve an Onfido SDK Token',
      description:
        'Get an SDK token to activate the Onfido SDK flow within your app. You will have to keep track of the SDK token so you can pass it back when you upload the SDK outcome. We recommend storing the token in memory rather than persistent storage to reduce any unnecessary overhead in your app.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'referrer?': type('string'),
        'platform?': type('string'),
      }),
    )
    .output(type({ 'token?': 'string' })),
  postV1AccountsAccountIdOptionsApproval: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/options/approval',
      tags: ['Accounts'],
      summary: 'Request options trading for an account (BETA)',
      description:
        "This endpoint requests options trading for an account.\nFollowing submission, an assigned administrator will review the request.\nUpon approval, the account's options_approved_level parameter will be modified, granting the account the ability to participate in options trading.\nNote: This endpoint is only available for partners who have been enabled for Options BETA.",
      successDescription: 'The request was submitted successfully.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'level?': type('1 | 2 | 3').describe(
          'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
      }),
    )
    .output(OptionsApprovalResponseSchema),
  getV1AccountsAccountIdRecipientBanks: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/recipient_banks',
      tags: ['Funding', 'Accounts'],
      summary: 'Retrieve Bank Relationships for an Account',
      description: 'Retrieves Bank Relationships for an account',
      successDescription:
        'An array of Bank relationships attached to this Account.\n\nAn empty array will be returned if no Bank relationships have been attached to this account',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'status?': type("'ACTIVE' | 'INACTIVE'"),
        'bank_name?': type('string'),
      }),
    )
    .output(type(BankSchema).array()),
  postV1AccountsAccountIdRecipientBanks: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/recipient_banks',
      tags: ['Funding', 'Accounts'],
      summary: 'Create a Bank Relationship for an Account',
      description: 'If successful, retrieves Bank Relationships for an account',
      successDescription: 'The created Bank relationship',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        account_number: type('string'),
        bank_code: type('string').describe('9-Digit ABA RTN (Routing Number) or BIC'),
        bank_code_type: type("'ABA' | 'BIC'").describe('ABA (Domestic) or BIC (International)'),
        'city?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'country?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'extra_fields?': BankAdditionalFieldsSchema,
        name: type('string').describe('Name of recipient bank'),
        'postal_code?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
        ),
        'state_province?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
        'street_address?': type('string').describe(
          'Only for international banks, ie if bank_code_type = BIC',
        ),
      }),
    )
    .output(BankSchema),
  deleteV1AccountsAccountIdRecipientBanksBankId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{account_id}/recipient_banks/{bank_id}',
      tags: ['Funding'],
      summary: 'Delete a Bank Relationship for an Account',
      description: 'If successful, deletes Bank Relationship for an account',
      successStatus: 204,
      successDescription: 'Success (No Content)',
    })
    .input(type({ account_id: type('string.uuid'), bank_id: type('string.uuid') })),
  postV1AccountsAccountIdTokenizationCallbackMint: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/tokenization/callback/mint',
      tags: ['Tokenization'],
      summary: 'Confirm Tokenized Asset Minted',
      description:
        'This endpoint is used by the issuer to confirm the minting of tokenized assets previously requested by the Authorized Participant.',
      successDescription: 'Successfully confirmed minting of a tokenized asset.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'client_account_id?': type('string.uuid').describe(
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
        ),
        'client_external_account_id?': type('string').describe(
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
        ),
        'client_id?': type('string').describe(
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        ),
        'network?': TokenizationNetworkSchema,
        tokenization_request_id: type('string.uuid').describe(
          'Unique identifier of the tokenization request',
        ),
        tx_hash: type('string').describe(
          'Transaction hash of the completed request on the blockchain',
        ),
        'wallet_address?': type('string').describe(
          'The wallet address to receive the tokenized asset',
        ),
      }),
    )
    .output(TokenizationRequestSchema),
  postV1AccountsAccountIdTokenizationCallbackRedeem: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/tokenization/callback/redeem',
      tags: ['Tokenization'],
      summary: 'Redeem a Tokenized Asset',
      description:
        "This endpoint is used by the tokenized asset issuer to confirm the redemption of tokens previously held in the Authorized Participant's wallet. When the issuer invokes this endpoint, Alpaca will  initiate a journal of the underlying asset into the Authorized Participant's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one redeem request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nredemption. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
      successDescription: 'Successfully requested redemption of a tokenized asset.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'client_account_id?': type('string.uuid').describe(
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
        ),
        'client_external_account_id?': type('string').describe(
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
        ),
        'client_id?': type('string').describe(
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        ),
        issuer_request_id: type('string').describe(
          'Unique identifier of the redemption request set by the issuer',
        ),
        network: TokenizationNetworkSchema,
        qty: type('string').describe(
          'The quantity to convert into the underlying asset. It can be fractional.',
        ),
        token_symbol: type('string').describe('The tokenized asset symbol'),
        tx_hash: type('string').describe(
          'Transaction hash of the completed request on the blockchain',
        ),
        underlying_symbol: type('string').describe('The underlying asset symbol'),
        wallet_address: type('string').describe(
          'The address where the redeemed tokens were originally held',
        ),
      }),
    )
    .output(TokenizationRedeemResponseSchema),
  postV1AccountsAccountIdTokenizationMint: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/tokenization/mint',
      tags: ['Tokenization'],
      summary: 'Mint a Tokenized Asset',
      description:
        "This endpoint is used by an Authorized Participant to request the minting of a tokenized asset. Alpaca will initiate a journal of the underlying asset from the Authorized Participant's account to the issuer's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
      successDescription: 'Successfully requested minting of a tokenized asset.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'client_request_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
          ),
        issuer: TokenizationIssuerSchema,
        network: TokenizationNetworkSchema,
        qty: type('string').describe(
          'The underlying quantity to convert into the tokenized asset. It can be fractional.',
        ),
        underlying_symbol: type('string').describe('The underlying asset symbol'),
        wallet_address: type('string').describe(
          'The wallet address to receive the tokenized asset',
        ),
      }),
    )
    .output(TokenizationMintResponseSchema),
  getV1AccountsAccountIdTokenizationRequests: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/tokenization/requests',
      tags: ['Tokenization'],
      summary: 'List Tokenization Requests',
      description:
        'Retrieve tokenization requests for the account. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP). The list can contain both mint and redeem requests.',
      successDescription: 'Successful response\n\nA list of tokenization requests',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'type?': type("'mint' | 'redeem'"),
        'status?': type("'pending' | 'rejected' | 'completed'"),
        'underlying_symbol?': type('string'),
        'issuer?': TokenizationIssuerSchema,
        'network?': TokenizationNetworkSchema,
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TokenizationRequestSchema).array()),
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/tokenization/requests/{tokenization_request_id}',
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by ID',
      description:
        'Retrieve a single tokenization request by its `tokenization_request_id`. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP), and returns either a mint or a redeem request.',
      successDescription: 'Successful response',
    })
    .input(type({ account_id: type('string.uuid'), tokenization_request_id: type('string.uuid') }))
    .output(TokenizationRequestSchema),
  getV1AccountsAccountIdTokenizationRequestsByClientRequestId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/tokenization/requests:by_client_request_id',
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by `client_request_id`',
      description:
        "Retrieve a single tokenization request by the Authorized Participant's `client_request_id`, the AP-supplied label originally passed on the mint request. Available to Authorized Participants and to issuers that are affiliated with the AP. Returns the matching mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.",
      successDescription: 'Successful response',
    })
    .input(type({ account_id: type('string.uuid'), client_request_id: type('string') }))
    .output(TokenizationRequestSchema),
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/tokenization/requests:by_issuer_request_id',
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by `issuer_request_id`',
      description:
        'Retrieve a single tokenization request by the `issuer_request_id`. Returns either a mint or a redeem request. Can be called by issuers only.',
      successDescription: 'Successful response',
    })
    .input(type({ account_id: type('string.uuid'), issuer_request_id: type('string') }))
    .output(TokenizationRequestSchema),
  getV1AccountsAccountIdTransfers: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/transfers',
      tags: ['Funding'],
      summary: 'Retrieve List of Transfers for an Account.',
      description:
        'You can query a list of transfers for an account.\n\n\nYou can filter requested transfers by values such as direction and status.\n\nReturns a list of transfer entities ordered by created_at\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'direction?': type("'INCOMING' | 'OUTGOING'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(TransferSchema).array()),
  postV1AccountsAccountIdTransfers: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/transfers',
      tags: ['Funding', 'Accounts'],
      summary: 'Request a New Transfer',
      description:
        'Create a new transfer to deposit money into or withdraw money from an account.\n\nTwo `transfer_type` values are accepted, and both are available in sandbox and production:\n\n- **`ach`** — supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions. A `relationship_id` from a previously created [ACH Relationship](https://docs.alpaca.markets/reference/createachrelationshipforaccount) is required.\n- **`wire`** — supports the `OUTGOING` (withdrawal) direction only. Incoming wires cannot be initiated through this endpoint; they are pushed in by the sending bank and recorded automatically. A `bank_id` from a previously created [Bank Relationship](https://docs.alpaca.markets/reference/createrecipientbank) is required, and the bank must be in `APPROVED` status before the transfer will progress past `QUEUED`.\n\nIn the sandbox environment, ACH deposits and withdrawals settle instantly against virtual funds. Outgoing wire withdrawals are accepted and simulated end-to-end — no funds are transmitted to a bank, but the transfer progresses to `COMPLETE` and the account is debited against virtual funds. Sandbox wire withdrawals are asynchronous (not instant) and auto-complete on weekdays only; transfers submitted on a weekend will not progress until Monday. To fund an account with an incoming wire in sandbox, use [Simulate an Incoming Wire Transfer](https://docs.alpaca.markets/reference/createincomingwire) (`POST /v1/testing/incoming_wires`). For more on funding accounts in sandbox, see [this tutorial](https://alpaca.markets/learn/fund-broker-api/).\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests for the same account with the same key and an identical\nrequest create only one transfer. A subsequent request returns `200` with the\npreviously created transfer, showing its current `status`, and the\n`Idempotency-Replayed: true` response header (no duplicate is created). If the same\nkey is used for the same account with a different request, the API returns\n`422 Unprocessable Entity`.\n\n- **Key**: at most 36 characters; an empty key, a longer one or one that is not\n  valid UTF-8 returns `400 Bad Request`. Send the bare value, without quotes: the\n  key is compared exactly as sent and is case-sensitive.\n- **Identical request**: requests are compared on `transfer_type`, `direction`,\n  `amount`, `relationship_id` / `bank_id`, `fee_payment_method`,\n  `additional_information` and `ira`. Fields are compared as sent: an\n  omitted field does not match the same field sent with its default value (for\n  example `fee_payment_method` or `ira.tax_year`). `amount` and the withholding\n  percentages are compared by value, so `100` matches `100.00`.\n- **Scope**: keys are scoped to the account in the path. The same key used for another\n  account is independent and creates a separate transfer.\n- **Concurrent requests**: two requests for the same account with the same key never\n  create two transfers. If they run at the same time, one creates the transfer and the\n  other returns it, or returns `422` if its request differs. Rarely, it can fail a\n  check while the first is still in progress; retry it with the same key.\n- **Failed requests**: a key is stored only when a transfer is created. If a request\n  fails (for example with a `4xx` or `5xx` response) and no transfer was created, a\n  retry with the same key, including one with a corrected request, is processed as a\n  new request.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a unique client-generated UUIDv7 or UUIDv4\nvalue for each transfer.',
      successDescription: 'Successfully requested a transfer.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'additional_information?': type('string | null').describe(
          'Additional details for when type = `wire`',
        ),
        amount: type('string').describe('Must be > 0.00'),
        'bank_id?': type('string.uuid').describe(
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
        ),
        direction: TransferDirectionSchema,
        'fee_payment_method?': FeePaymentMethodSchema,
        'ira?': TransferIRASchema,
        'relationship_id?': type('string.uuid').describe(
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
        ),
        transfer_type: TransferTypeSchema,
      }),
    )
    .output(TransferSchema),
  deleteV1AccountsAccountIdTransfersTransferId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{account_id}/transfers/{transfer_id}',
      tags: ['Funding'],
      summary: 'Request to Close a Transfer',
      description: 'Request to close a transfer',
      successDescription: 'Success',
    })
    .input(type({ account_id: type('string.uuid'), transfer_id: type('string.uuid') })),
  getV1AccountsAccountIdWallets: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/wallets',
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Wallets',
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      successDescription:
        'A single wallet object if an asset is specified or an array of wallet objects if no asset is specified',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'asset?': type('string'),
        'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'"),
        'network?': type("'ethereum' | 'solana'"),
      }),
    )
    .output(CryptoWalletSchema),
  getV1AccountsAccountIdWalletsTransfers: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/wallets/transfers',
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Transfers',
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      successDescription: 'An array of transfer objects',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(CryptoTransferSchema),
  postV1AccountsAccountIdWalletsTransfers: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/wallets/transfers',
      tags: ['Crypto Funding'],
      summary: 'Request a New Withdrawal',
      description:
        'Creates a withdrawal request. Note that outgoing withdrawals must be sent to a whitelisted address and you must whitelist addresses at least 24 hours in advance. If you attempt to withdraw funds to a non-whitelisted address then the transfer will be rejected.',
      successDescription: 'Successfully requested a transfer.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        address: type('string').describe('The destination wallet address'),
        amount: type('string').describe(
          "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
        ),
        asset: type('string'),
        'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
          'Optional chain identifier. The blockchain network used for the withdrawal.',
        ),
      }),
    )
    .output(CryptoTransferSchema),
  getV1AccountsAccountIdWalletsTransfersTransferId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/wallets/transfers/{transfer_id}',
      tags: ['Crypto Funding'],
      summary: 'Retrieve a Crypto Funding Transfer',
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      successDescription: 'A single crypto transfer object',
    })
    .input(type({ account_id: type('string.uuid'), transfer_id: type('string') }))
    .output(CryptoTransferSchema),
  getV1AccountsAccountIdWalletsWhitelists: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{account_id}/wallets/whitelists',
      tags: ['Crypto Funding'],
      summary: 'An array of whitelisted addresses',
      description:
        'Returns the list of whitelisted withdrawal addresses for the specified account.',
      successDescription: 'An array of whitelisted objects',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(WhitelistedAddressSchema),
  postV1AccountsAccountIdWalletsWhitelists: oc
    .route({
      method: 'POST',
      path: '/v1/accounts/{account_id}/wallets/whitelists',
      tags: ['Crypto Funding'],
      summary: 'Request a new whitelisted address',
      description:
        'Submits a new whitelisted withdrawal address for the specified account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to the account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      successDescription: 'Successfully requested a whitelisted address',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'address?': type('string').describe('The address to be whitelisted'),
        'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
        'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
          'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
        ),
        'travel_rule_info?': TravelRuleInfoSchema,
      }),
    )
    .output(WhitelistedAddressSchema),
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{account_id}/wallets/whitelists/{whitelisted_address_id}',
      tags: ['Crypto Funding'],
      summary: 'Delete a whitelisted address',
      description:
        'Deletes a whitelisted withdrawal address from the specified account by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
      successDescription: 'Successfully deleted a whitelisted address',
    })
    .input(type({ account_id: type('string.uuid'), whitelisted_address_id: type('string') })),
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: oc
    .route({
      method: 'PATCH',
      path: '/v1/accounts/{account_id}/wallets/whitelists/{whitelisted_address_id}/travel-rule-info',
      tags: ['Crypto Funding'],
      summary: 'Update travel rule information for a whitelisted wallet',
      description:
        "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
      successDescription: 'Successfully updated travel rule information',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        whitelisted_address_id: type('string.uuid'),
        travel_rule_info: TravelRuleInfoSchema,
      }),
    ),
  getV1AccountsActivities: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/activities',
      tags: ['Accounts'],
      summary: 'Retrieve Account Activities',
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.',
      successDescription: 'Success',
    })
    .input(
      type({
        'account_id?': type('string.uuid'),
        'activity_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ActivityTypeFilterSchema).array(),
          ),
        ),
        'category?': type("'trade_activity' | 'non_trade_activity'"),
        'order_id?': type('string.uuid'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': type("'asc' | 'desc'"),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': type('string'),
      }),
    )
    .output(type(ActivitySchema).array()),
  getV1AccountsActivitiesActivityType: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/activities/{activity_type}',
      tags: ['Accounts'],
      summary: 'Retrieve Account Activities of Specific Type',
      description:
        "Retrieves an array of Activity by type.\n\nIf {activity_type} is provided as part of the URL, category cannot be provided as query parameter. They are mutually exclusive.\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the end of your current page of results.\n  for example if in your first response the id of the last Activity item returned in the array was `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you'd pass that value as `page_token` to get the next page of results\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.",
      successDescription: 'Success',
    })
    .input(
      type({
        activity_type: ActivityTypeFilterSchema,
        'account_id?': type('string.uuid'),
        'order_id?': type('string.uuid'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': type("'asc' | 'desc'"),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': type('string'),
      }),
    )
    .output(type(ActivitySchema).array()),
  getV1AccountsIraExcessContributions: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/ira_excess_contributions',
      tags: ['IRA'],
      summary: 'Retrieve Excess Contributions',
      description: 'Returns all overcontributed IRA accounts',
      successDescription: 'list of overcontributed IRA accounts',
    })
    .output(type(OvercontributedIRAAccountSchema).array()),
  getV1AccountsOptionsApprovals: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/options/approvals',
      tags: ['Accounts'],
      summary: 'Retrieve options level approval requests (BETA)',
      description:
        'This endpoint retrieves options trading level approval requests. Query parameters can be specified to filter the results. If multiple query parameters are specified, the results will be filtered to include only those that match all of the specified parameters. Each query parameter can only be specified once.',
      successDescription: 'The request was submitted successfully.',
    })
    .input(
      type({
        'account_id?': type('string.uuid'),
        'requested_level?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3')
          .describe(
            'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
          ),
        'approved_level?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3')
          .describe(
            'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
          ),
        'status?': OptionsApprovalStatusSchema,
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': type('string'),
      }),
    )
    .output(OptionsApprovalsListSchema),
  getV1AccountsPositions: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/positions',
      tags: ['Trading'],
      summary: 'Bulk Fetch All Accounts Positions',
      description:
        "Retrieves a list of the account's open positions.\nThis endpoint is deprecated and will be removed in the future. Please use the [GET /v1/reporting/eod/positions endpoint](https://docs.alpaca.markets/reference/get-v1-reporting-eod-positions) instead.\n",
      deprecated: true,
      successDescription:
        "The response contains two fields:\n\nasof: the timestamp for which the positions are returned. It is always the last market close\n\npositions: an account-id to position list map, contains the requested page's accounts\nThe positions map is empty for the last page.\n\nNote: when fetching bulk positions, which can take multiple minutes depending on the number of accounts managed have, a market close can happen, and after that a new set of results might be returned. To make sure results are consistent, please always check that the as_of field didn't change during the whole fetching process.",
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'as_of?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'positions?': type({}),
      }),
    ),
  postV1Agreements: oc
    .route({
      method: 'POST',
      path: '/v1/agreements',
      tags: ['Agreements'],
      summary: 'Create a Signed Agreement',
      description:
        'Create a signed agreement for a party.\n\nUse this endpoint to record party-level agreements after party creation (for example\n`certifications_and_resolutions_statement` when it was not included on `POST /v1/parties`),\nor to record per-account agreements that require an `account_id`.\nParty-level agreements cannot be added via `PATCH /v1/parties/{id}` — use this endpoint instead.\n\nSee [Business Trading Accounts — Party-Level Agreements](https://docs.alpaca.markets/us/docs/business-trading-accounts#party-level-agreements)\nfor the party-first onboarding flow.\n',
      successStatus: 201,
      successDescription: 'Agreement created successfully',
    })
    .input(CreateAgreementRequestSchema)
    .output(SignedAgreementSchema),
  getV1Assets: oc
    .route({
      method: 'GET',
      path: '/v1/assets',
      tags: ['Assets'],
      summary: 'Retrieve All Assets',
      description: 'Returns all assets',
      successDescription: 'An array of asset objects.',
    })
    .input(
      type({
        'status?': type("'active' | 'inactive' | 'all'"),
        'asset_class?': type("'us_equity' | 'crypto'"),
        'attributes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'ptp_no_exception' | 'ptp_with_exception' | 'ipo' | 'has_options' | 'options_late_close' | 'fractional_eh_enabled' | 'overnight_tradable' | 'overnight_halted'",
            ).array(),
          ),
        ),
      }),
    )
    .output(type(AssetSchema).array()),
  getV1AssetsSymbolOrAssetId: oc
    .route({
      method: 'GET',
      path: '/v1/assets/{symbol_or_asset_id}',
      tags: ['Assets'],
      summary: 'Retrieve an Asset by ID',
      description: 'Returns the requested asset, if found',
      successDescription: 'Returns asset',
    })
    .input(type({ symbol_or_asset_id: type('string') }))
    .output(AssetSchema),
  getV1AssetsEntryRequirements: oc
    .route({
      method: 'GET',
      path: '/v1/assets/entry-requirements',
      tags: ['Assets'],
      summary: 'Retrieve Entry Requirements for requested assets',
      description: 'Returns all entry-requirements',
      successDescription: 'An array of asset entry requirement objects.',
    })
    .input(type({ symbols: type('string') }))
    .output(type(AssetEntryRequirementsSchema).array()),
  getV1AssetsFixedIncomeUsCorporates: oc
    .route({
      method: 'GET',
      path: '/v1/assets/fixed_income/us_corporates',
      tags: ['Assets'],
      summary: 'Get US corporates',
      description:
        'Serves the list of US corporates available at Alpaca. The response is sorted by ISIN.',
    })
    .input(
      type({
        'bond_status?': BondStatusSchema,
        'isins?': type('string'),
        'cusips?': type('string'),
        'tickers?': type('string'),
      }),
    )
    .output(UsCorporatesRespSchema),
  getV1AssetsFixedIncomeUsTreasuries: oc
    .route({
      method: 'GET',
      path: '/v1/assets/fixed_income/us_treasuries',
      tags: ['Assets'],
      summary: 'Get US treasuries',
      description:
        'Serves the list of US treasuries available at Alpaca. The response is sorted by ISIN.',
    })
    .input(
      type({
        'subtype?': TreasurySubtypeSchema,
        'bond_status?': BondStatusSchema,
        'cusips?': type('string'),
        'isins?': type('string'),
      }),
    )
    .output(UsTreasuriesRespSchema),
  getV1Calendar: oc
    .route({
      method: 'GET',
      path: '/v1/calendar',
      tags: ['Calendar'],
      summary: 'Get US Market Calendar',
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
    })
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_type?': type("'TRADING' | 'SETTLEMENT'"),
      }),
    )
    .output(LegacyPublicCalendarRespSchema),
  getV1CashInterestAprTiers: oc
    .route({
      method: 'GET',
      path: '/v1/cash_interest/apr_tiers',
      tags: ['Cash Interest'],
      summary: 'List APR Tiers',
      description:
        'List all available APR tiers. These tiers may be assigned to an account, and will be used to determine the interest rate paid on uninvested cash balances.',
      successDescription:
        'Successful response, returns a list of APR tiers or none if no tiers are available.',
    })
    .output(ListAPRTiersResponseSchema),
  getV1Clock: oc
    .route({
      method: 'GET',
      path: '/v1/clock',
      tags: ['Calendar'],
      summary: 'Get US Market Clock',
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
    })
    .output(LegacyClockSchema),
  getV1CorporateActionsAnnouncements: oc
    .route({
      method: 'GET',
      path: '/v1/corporate_actions/announcements',
      tags: ['Corporate Actions'],
      summary: 'Retrieve Announcements',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      deprecated: true,
    })
    .input(
      type({
        ca_types: type('string'),
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'symbol?': type('string'),
        'cusip?': type('string'),
        'date_type?': type("'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'"),
      }),
    )
    .output(type(AnnouncementSchema).array()),
  getV1CorporateActionsAnnouncementsId: oc
    .route({
      method: 'GET',
      path: '/v1/corporate_actions/announcements/{id}',
      tags: ['Corporate Actions'],
      summary: 'Retrieve a Specific Announcement',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      deprecated: true,
      successDescription: 'An Announcement object.',
    })
    .input(type({ id: type('string') })),
  getV1CountryInfo: oc
    .route({
      method: 'GET',
      path: '/v1/country-info',
      tags: ['Country Info'],
      summary: 'Retrieve countries information',
      description:
        'The Country Info API serves country information for every supported countries including risk ratings and supported crypto states where applicable.',
      successDescription: 'Returns the countries information as a map',
    })
    .output(CountryInfosSchema),
  getV1EventsAccountsStatus: oc
    .route({
      method: 'GET',
      path: '/v1/events/accounts/status',
      tags: ['Events'],
      summary: 'Subscribe to Account Status Events (SSE)',
      description:
        "The accounts events API provides streaming of account changes as they occur, via SSE (server sent events). Past events can also be queried.\n\nEvents are generated for changes to the following account properties:\n- account_blocked\n- admin_configurations\n- cash_interest\n- crypto_status\n- kyc_results\n- options\n- status\n- trading_blocked\n\nOnly the changed properties are included in the event payload.\n\nQuery Parameter Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` is required if `until` specified\n- `since_id` is required if `until_id` specified\n- `since_ulid` is required if `until_ulid` specified\n- `since`, `since_id` and `since_ulid` can't be used at the same time\n\nBehavior:\nThis API supports querying a range of events, starting now or in the past. If the end of the range is in the future or not specified, the connection is kept open and future events are pushed.\n\nTo be specific:\n- if `since`, `since_id` or `since_ulid` is not specified, this will not return any historic data\n- if `until`, `until_id` or `until_ulid` is reached, the stream will end with a status of 200\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'until_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'id?': type('string'),
      }),
    ),
  getV1EventsJournalsStatus: oc
    .route({
      method: 'GET',
      path: '/v1/events/journals/status',
      tags: ['Events'],
      summary: 'Subscribe to Journal Events (SSE) (Legacy)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to journal status updates as they get processed by our backoffice.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nThere is no compatibility between /v1/events/journals/status and /v2/events/journals/status, the ids (ulid) are always different, and the number of events might also different\n\nPlease note that the new `/v2` endpoint, is the same as, and was originally available under `/v2beta1`.\nWe encourage all customers to adjust their codebase from that interim beta endpoint to the `/v2` stable endpoint.\nIn the near future we will setup permanent redirect from `/v2beta1` to `/v2` before we completely remove the beta endpoint.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'until_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'id?': type('string'),
      }),
    ),
  getV1EventsNta: oc
    .route({
      method: 'GET',
      path: '/v1/events/nta',
      tags: ['Events'],
      summary: 'Subscribe to Non-Trading Activities Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to non-trading activities updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nYou can listen to when NTAs are pushed such as CSDs, JNLC (journals) or FEEs.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)'",
    })
    .input(
      type({
        'id?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'until_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'include_preprocessing?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'group_id?': type('string.uuid'),
      }),
    ),
  getV1EventsTransfersStatus: oc
    .route({
      method: 'GET',
      path: '/v1/events/transfers/status',
      tags: ['Events'],
      summary: 'Subscribe to Transfer Events (SSE) (Legacy)',
      description:
        "**Deprecation notice**\n\nAs part of the deprecation process, the legacy transfer events API is now only available for existing broker-partners at `GET /v1/events/transfers/status` and for compatibility reasons.\n\nAll new broker partners will not have the option to use the legacy transfer events endpoint.\n\nThey should integrate with the new `/v2/events/funding/status` endpoint instead.\n\nAlso, all existing broker partners are now recommended to upgrade to the `/v2/events/funding/status` endpoint, which provides faster event delivery times.\n\n---\n\nThe Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to transfer status updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.",
      deprecated: true,
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'until_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV1FpslAnalyticsAccountIdLoans: oc
    .route({
      method: 'GET',
      path: '/v1/fpsl/analytics/{account_id}/loans',
      tags: ['FPSL Program'],
      summary: 'Read FPSL Loans Analytics for an Account',
      description:
        'Returns aggregated FPSL interest and loan-activity counts for one account over a date range. Use this for "earned so far this month" customer UIs and for supervisory spot-checks against your internal accrual model.\n\nThe `{account_id}` path parameter accepts a account UUID (aggregation for that account).',
      successDescription: 'Returns the aggregated FPSL loan analytics for the account.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(FPSLAnalyticsLoansResponseSchema),
  getV1FpslLoans: oc
    .route({
      method: 'GET',
      path: '/v1/fpsl/loans',
      tags: ['FPSL Program'],
      summary: 'List FPSL Loans',
      description:
        'Returns a list of all FPSL loans that match the specified filter criteria, ordered in ascending order by `date`, `account_number`, and `symbol`. Each entry represents a loan of a `symbol` on a given `date`, made on behalf of the specified `account_number`.',
      successDescription:
        'Returns a list of FPSL loans for the account, or an empty list if no loans are found.',
    })
    .input(
      type({
        'account_id?': type('string.uuid'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_token?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    )
    .output(ListFPSLLoansResponseSchema),
  getV1FpslTiers: oc
    .route({
      method: 'GET',
      path: '/v1/fpsl/tiers',
      tags: ['FPSL Program'],
      summary: 'List FPSL Tiers',
      description: 'List all available FPSL tiers. These tiers may be assigned to an account.',
      successDescription:
        'Successful response, returns a list of FPSL tiers or none if no tiers are available.',
    })
    .output(type(FPSLTierSchema).array()),
  getV1InstantFunding: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding',
      tags: ['Instant Funding'],
      summary: 'Get Instant Funding List',
      description:
        'Returns a list of instant funding records based on the query parameters. The results are\npaginated, sorted, and filtered based on the parameters provided.',
      successDescription: 'list of transfers',
    })
    .input(
      type({
        'sort_by?': ListSortBySchema,
        'sort_order?': SortOrderSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'system_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deadline?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': InstantFundingStatusSchema,
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(InstantFundingSchema).array()),
  postV1InstantFunding: oc
    .route({
      method: 'POST',
      path: '/v1/instant_funding',
      tags: ['Instant Funding'],
      summary: 'Create an instant funding request',
      description:
        'Creates an instant funding request. The request will be processed and the funds will be\nmade available to the account in the form of a Memopost non trade activity. Upon settlement\nthe Memoposted will be corrected to a CSD activity.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one transfer. A subsequent request returns the previously created\ntransfer with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a client-generated unique value (e.g. UUID).\n',
      successDescription: 'Instant transfer request created.',
    })
    .input(CreateIFTransferRequestSchema)
    .output(InstantFundingSchema),
  getV1InstantFundingInstantFundingId: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/{instant_funding_id}',
      tags: ['Instant Funding'],
      summary: 'Get an instant funding request',
      description: 'Returns an instant funding transfer based on the ID supplied.',
      successDescription: 'Successful response.',
    })
    .input(type({ instant_funding_id: type('string') }))
    .output(InstantFundingSchema),
  deleteV1InstantFundingInstantFundingId: oc
    .route({
      method: 'DELETE',
      path: '/v1/instant_funding/{instant_funding_id}',
      tags: ['Instant Funding'],
      summary: 'Cancel an instant funding request',
      description: 'Cancels a single instant funding request based on the ID supplied if possible.',
      successStatus: 204,
      successDescription: 'Successful response.',
    })
    .input(type({ instant_funding_id: type('string') })),
  getV1InstantFundingLimits: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/limits',
      tags: ['Instant Funding'],
      summary: 'Get instant funding limits',
      description:
        'Returns globally configured limits for the correspondent. These limits are used to determine\nthe maximum amount that can be extended to all accounts, and reaching this limit will result\nin further requests to create instant funding requests being rejected.',
      successDescription: 'correspondent instant funding limits',
    })
    .output(CorrespondentLimitSchema),
  getV1InstantFundingLimitsAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/limits/accounts',
      tags: ['Instant Funding'],
      summary: 'Get instant funding account limits',
      description: 'Returns the limits for individual partner accounts.',
      successDescription: 'individual broker account limits',
    })
    .input(
      type({
        account_numbers: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(AccountLimitSchema).array()),
  getV1InstantFundingReports: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/reports',
      tags: ['Instant Funding'],
      summary: 'Get instant funding report',
      description:
        'Returns instant funding reports which are to be used for daily reconciliation reporting.',
      successDescription: 'Successful response.',
    })
    .input(
      type({
        'report_type?': type("'summary' | 'detail'"),
        'system_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(type(ReportsResponseSchema).array()),
  getV1InstantFundingSettlements: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/settlements',
      tags: ['Instant Funding'],
      summary: 'List settlements',
      description: 'Returns all settlements filtered by status if provided.',
      successDescription: 'Successful response.',
    })
    .input(type({ 'statuses?': type('string') }))
    .output(SettlementsResponseSchema),
  postV1InstantFundingSettlements: oc
    .route({
      method: 'POST',
      path: '/v1/instant_funding/settlements',
      tags: ['Instant Funding'],
      summary: 'Create a new settlement',
      description:
        'Creates a new settlement, which will trigger the reconciliation process for all included\ntransfers and their interests. There is a limit of 50,000 transfers per settlement. If more\nthan 50,000 transfers need to be settled, they should be batched in multiple settlements.',
      successDescription: 'Settlement created.',
    })
    .input(CreateSettlementRequestSchema)
    .output(SettlementResponseSchema),
  getV1InstantFundingSettlementsSettlementId: oc
    .route({
      method: 'GET',
      path: '/v1/instant_funding/settlements/{settlement_id}',
      tags: ['Instant Funding'],
      summary: 'Get a single settlement',
      description: 'Returns the settlement specified by the path parameter.',
      successDescription: 'Successful response.',
    })
    .input(type({ settlement_id: type('string.uuid') }))
    .output(SettlementResponseSchema),
  getV1Ipos: oc
    .route({
      method: 'GET',
      path: '/v1/ipos',
      tags: ['IPO'],
      summary: 'List IPO Offerings',
      description:
        'Returns a paginated list of IPO offerings currently known to Alpaca.\n\nUse this endpoint to power IPO discovery surfaces (e.g. an "Upcoming IPOs" list). Real-time lifecycle changes (availability, prospectus, 60-minute mail, allocations, cancellations) are pushed over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      successDescription: 'A page of IPO offerings.',
    })
    .input(
      type({
        'availability?': type("'available' | 'not_available' | 'closed'"),
        'ticker?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'page_token?': type('string'),
      }),
    )
    .output(IPOOfferingListResponseSchema),
  getV1IposOfferingReference: oc
    .route({
      method: 'GET',
      path: '/v1/ipos/{offering_reference}',
      tags: ['IPO'],
      summary: 'Retrieve an IPO Offering',
      description:
        'Returns a single IPO offering by `offering_reference`.\n\nThe `offering_reference` value matches the one delivered on the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      successDescription: 'The requested IPO offering.',
    })
    .input(type({ offering_reference: type('string') }))
    .output(IPOOfferingResponseSchema),
  getV1JitSettlements: oc
    .route({
      method: 'GET',
      path: '/v1/jit/settlements',
      tags: ['Funding'],
      summary: 'List all JIT Settlements',
      description: 'Returns all JIT settlements filtered by status if provided.',
      successDescription: 'Successful response.',
    })
    .input(type({ 'statuses?': type('string') }))
    .output(SettlementsResponseSchema),
  postV1JitSettlements: oc
    .route({
      method: 'POST',
      path: '/v1/jit/settlements',
      tags: ['Funding'],
      summary: 'Create a new JIT settlement',
      description:
        'Creates a new JIT settlement, which will trigger the reconciliation process for all included accounts. There is a limit of 150,000 accounts per settlement. If more than 150,000 accounts need to be settled, they should be batched in multiple settlements.\n',
      successDescription: 'Settlement created.',
    })
    .input(CreateJITSettlementRequestSchema)
    .output(SettlementResponseSchema),
  getV1JitSettlementsSettlementId: oc
    .route({
      method: 'GET',
      path: '/v1/jit/settlements/{settlement_id}',
      tags: ['Funding'],
      summary: 'Get a single JIT settlement',
      description: 'Returns the JIT settlement specified by the path parameter.',
      successDescription: 'Successful response.',
    })
    .input(type({ settlement_id: type('string.uuid') }))
    .output(SettlementResponseSchema),
  getV1Journals: oc
    .route({
      method: 'GET',
      path: '/v1/journals',
      tags: ['Journals'],
      summary: 'Retrieve a List Journals',
      description: 'Returns an array of journal objects.',
    })
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': JournalStatusSchema,
        'entry_type?': type("'JNLC' | 'JNLS'"),
        'to_account?': type('string.uuid'),
        'from_account?': type('string.uuid'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(JournalSchema).array()),
  postV1Journals: oc
    .route({
      method: 'POST',
      path: '/v1/journals',
      tags: ['Journals'],
      summary: 'Create a Journal',
      description:
        'A journal can be JNLC (move cash) or JNLS (move shares), dictated by `entry_type`. Generally, journal requests are subject to approval and starts from the `pending` status. The status changes are propagated through the Event API. Under certain conditions agreed for the partner, such journal transactions that meet the criteria are executed right away.\n\n**Idempotency**: Reusing the same key with an identical request returns the\npreviously created journal without creating a duplicate. Reusing the same key with\na different request returns `422 Unprocessable Entity`.\n',
      successDescription: 'The New Journal object',
    })
    .input(CreateJournalRequestSchema)
    .output(JournalSchema),
  getV1JournalsJournalId: oc
    .route({
      method: 'GET',
      path: '/v1/journals/{journal_id}',
      tags: ['Journals'],
      summary: 'Retrieve a Single Journal Entry',
      description:
        'You can query a specific journal entry that you submitted to Alpaca by passing into the query the journal_id.\n\nWill return a journal entry if a journal entry with journal_id exists, otherwise will throw an error.',
    })
    .input(type({ journal_id: type('string.uuid') }))
    .output(JournalSchema),
  deleteV1JournalsJournalId: oc
    .route({
      method: 'DELETE',
      path: '/v1/journals/{journal_id}',
      tags: ['Journals'],
      summary: 'Cancel a Journal',
      description:
        'You can delete a journal only while it is `pending` or `queued`. A journal that has moved past those statuses, including one that has been executed, cannot be deleted. To reverse an executed journal, create a mirror journal entry.',
      successStatus: 204,
      successDescription: 'The cancel request succeeded. (No-content)\n',
    })
    .input(type({ journal_id: type('string.uuid') })),
  postV1JournalsBatch: oc
    .route({
      method: 'POST',
      path: '/v1/journals/batch',
      tags: ['Journals'],
      summary: 'Create a Batch Journal Transaction (One-to-Many)',
      description:
        'You can create a batch of journal requests by using this endpoint. This is enabled on JNLC type Journals for now only.\n\nEvery single request must be valid for the entire batch operation to succeed.\n\nIn the case of a successful request, the response will contain an array of journal objects with an extra attribute error_message in the case when a specific account fails to receive a journal.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one batch. A subsequent request returns the previously created\nbatch with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\njournal batches. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate batches. Use a client-generated unique value (e.g. UUID).',
      successDescription:
        'an array of journal objects with an extra attribute error_message in the case when a specific account fails to receive a journal.',
    })
    .input(BatchJournalRequestSchema)
    .output(type(BatchJournalResponseSchema).array()),
  postV1JournalsReverseBatch: oc
    .route({
      method: 'POST',
      path: '/v1/journals/reverse_batch',
      tags: ['Journals'],
      summary: 'Create a Reverse Batch Journal Transaction (Many-to-One)',
      description:
        'You can also create a batch journal request by using the following endpoint. This is enabled on JNLC for now only.\n\nNote that if there is an invalid account_id the whole batch operation will be canceled.\nEvery single request must be valid for the entire batch operation to succeed.\n\nA successful response contains an array of JNLC journal objects. If any account or entry is invalid, the whole batch operation is canceled and no per-item error result is returned.',
    })
    .input(ReverseBatchJournalRequestSchema)
    .output(type(JNLCSchema).array()),
  postV1OauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/v1/oauth/authorize',
      tags: ['OAuth'],
      summary: 'Authorize an OAuth Token',
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      successDescription: 'Successfully issued a code.',
    })
    .input(OAuthTokenRequestSchema)
    .output(AuthorizeOAuthTokenResponseSchema),
  getV1OauthClientsClientId: oc
    .route({
      method: 'GET',
      path: '/v1/oauth/clients/{client_id}',
      tags: ['OAuth'],
      summary: 'Get an OAuth client',
      description:
        'The endpoint returns the details of OAuth client to display in the authorization page.\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        client_id: type('string.uuid'),
        'response_type?': type("'code' | 'token'"),
        'redirect_uri?': type('string'),
        'scope?': type('string'),
      }),
    )
    .output(OathClientResponseSchema),
  postV1OauthToken: oc
    .route({
      method: 'POST',
      path: '/v1/oauth/token',
      tags: ['OAuth'],
      summary: 'Issue an OAuth token',
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      successDescription: 'Success.',
    })
    .input(OAuthTokenRequestSchema)
    .output(IssueOAuthTokenResponseSchema),
  getV1OptionsContracts: oc
    .route({
      method: 'GET',
      path: '/v1/options/contracts',
      tags: ['Assets'],
      summary: 'Get Option Contracts (BETA)',
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      successDescription: 'Successful Response.',
    })
    .input(
      type({
        'underlying_symbols?': type('string'),
        'show_deliverables?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': type("'active' | 'inactive'"),
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'root_symbol?': type('string'),
        'type?': type("'call' | 'put'"),
        'style?': type("'american' | 'european'"),
        'strike_price_gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'strike_price_lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page_token?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ppind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'next_page_token?': NextPageTokenSchema,
        option_contracts: type(OptionContractSchema).array(),
      }),
    ),
  getV1OptionsContractsSymbolOrId: oc
    .route({
      method: 'GET',
      path: '/v1/options/contracts/{symbol_or_id}',
      tags: ['Assets'],
      summary: 'Get an option contract by ID or Symbol (BETA)',
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      successDescription: 'An option contract',
    })
    .input(type({ symbol_or_id: type('string') }))
    .output(OptionContractSchema),
  getV1RebalancingPortfolios: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/portfolios',
      tags: ['Rebalancing'],
      summary: 'List Portfolios',
      description:
        'Lists portfolios.\n\nWhen more than one query parameter is passed, only portfolios meeting all provided values will be returned (logical AND between parameter values).',
      successDescription: 'Array of Portfolios',
    })
    .input(
      type({
        'name?': type('string'),
        'description?': type('string'),
        'symbol?': type('string'),
        'portfolio_id?': type('string'),
        'status?': type("'active' | 'inactive' | 'needs_adjustment'"),
      }),
    )
    .output(type(PortfolioSchema).array()),
  postV1RebalancingPortfolios: oc
    .route({
      method: 'POST',
      path: '/v1/rebalancing/portfolios',
      tags: ['Rebalancing'],
      summary: 'Create Portfolio',
      description:
        'Creates a portfolio allocation containing securities and/or cash. Having no rebalancing conditions is allowed but the rebalance event would need to be triggered manually. Portfolios created with API may have multiple rebalance_conditions, but only one of type calendar.',
    })
    .input(
      type({
        'cooldown_days?': type('number.integer').describe(
          'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
        ),
        'description?': type('string').describe('Text to describe portfolio'),
        'name?': type('string').describe('Name of portfolio'),
        'rebalance_conditions?': type(RebalancingConditionsSchema)
          .array()
          .describe('Rebalancing conditions for portfolio'),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe(
            'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
          ),
      }),
    )
    .output(PortfolioSchema),
  getV1RebalancingPortfoliosPortfolioId: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/portfolios/{portfolio_id}',
      tags: ['Rebalancing'],
      summary: 'Get Portfolio by ID',
      description: 'Get a portfolio by its ID.',
    })
    .input(type({ portfolio_id: type('string') }))
    .output(PortfolioSchema),
  deleteV1RebalancingPortfoliosPortfolioId: oc
    .route({
      method: 'DELETE',
      path: '/v1/rebalancing/portfolios/{portfolio_id}',
      tags: ['Rebalancing'],
      summary: 'Inactivate Portfolio By ID',
      description:
        'Archives a portfolio (soft delete). Only permitted when the portfolio has no active subscriptions. Archived portfolios are hidden from the default list response and cannot be used for new subscriptions.',
      successStatus: 204,
    })
    .input(type({ portfolio_id: type('string') })),
  patchV1RebalancingPortfoliosPortfolioId: oc
    .route({
      method: 'PATCH',
      path: '/v1/rebalancing/portfolios/{portfolio_id}',
      tags: ['Rebalancing'],
      summary: 'Update Portfolio by ID',
      description:
        "Updates a portfolio. Only the fields provided are changed, and at least one of name, description, cooldown_days, weights, or rebalance_conditions is required. Omitting rebalance_conditions leaves the existing conditions unchanged; sending an empty array removes every condition. Updating a portfolio does not rebalance subscribed accounts by itself: each account is rebalanced the next time one of the portfolio's rebalance conditions is met during normal market hours, using the updated weights, and not while that account's cooldown is active. A portfolio with no rebalance conditions is rebalanced only when triggered manually.",
      successDescription: 'The updated portfolio',
    })
    .input(
      type({
        portfolio_id: type('string'),
        'cooldown_days?': type('number.integer').describe(
          'Used to update portfolio cooldown days.',
        ),
        'description?': type('string').describe('Used to update portfolio description.'),
        'name?': type('string').describe('Used to update portfolio name.'),
        'rebalance_conditions?': type(RebalancingConditionsSchema)
          .array()
          .describe(
            "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
          ),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe('Used to update portfolio weights.'),
      }),
    )
    .output(PortfolioSchema),
  getV1RebalancingRuns: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/runs',
      tags: ['Rebalancing'],
      summary: 'List All Runs.',
      description: 'Lists runs.',
      successDescription: 'The runs which match the query',
    })
    .input(
      type({
        'account_id?': type('string'),
        'status?': type('string'),
        'type?': type('string'),
        'page_token?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    )
    .output(
      type({
        next_page_token: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
        ),
        runs: type(PortfolioRunSchema).array(),
      }),
    ),
  postV1RebalancingRuns: oc
    .route({
      method: 'POST',
      path: '/v1/rebalancing/runs',
      tags: ['Rebalancing'],
      summary: 'Create Run',
      description:
        "Creates a rebalance run.\n\nOmit `weights` or provide an empty array to create a subscription-driven run using the account's active subscription. Provide a non-empty `weights` array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.\n\nThe determination of a run's orders and the execution of a run take place during normal market hours. Runs can be initiated outside normal market hours but remain `QUEUED` until normal market hours.\n\nOnly one run in a non-terminal status is allowed at any time.",
    })
    .input(
      type({
        account_id: type('string.uuid').describe('The account to create the run for.'),
        'amount?': type('string | number | null').describe(
          'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
        ),
        type: type("'full_rebalance' | 'invest_cash'").describe(
          'The kind of rebalance run to create.',
        ),
        'weights?': type(PortfolioWeightRequestSchema)
          .array()
          .describe(
            "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
          ),
      }),
    ),
  getV1RebalancingRunsRunId: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/runs/{run_id}',
      tags: ['Rebalancing'],
      summary: 'Get Run by ID',
      description: 'Get a run by its ID.',
      successDescription: 'The run object',
    })
    .input(type({ run_id: type('string') }))
    .output(PortfolioRunSchema),
  deleteV1RebalancingRunsRunId: oc
    .route({
      method: 'DELETE',
      path: '/v1/rebalancing/runs/{run_id}',
      tags: ['Rebalancing'],
      summary: 'Cancel Run by ID',
      description:
        "Cancels a run so it does not start, or is not retried. Only a run in QUEUED or IN_PROGRESS can be canceled. A run in any other status is rejected. Canceling does not stop a run that is already placing orders: those orders are not canceled, and the run's final status can replace CANCELED.",
      successStatus: 204,
    })
    .input(type({ run_id: type('string') })),
  getV1RebalancingSubscriptions: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/subscriptions',
      tags: ['Rebalancing'],
      summary: 'List All Subscriptions',
      description: 'Lists subscriptions',
    })
    .input(
      type({
        'account_id?': type('string'),
        'portfolio_id?': type('string'),
        'page_token?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    )
    .output(
      type({
        next_page_token: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
        ),
        subscriptions: type(PortfolioSubscriptionSchema).array(),
      }),
    ),
  postV1RebalancingSubscriptions: oc
    .route({
      method: 'POST',
      path: '/v1/rebalancing/subscriptions',
      tags: ['Rebalancing'],
      summary: 'Create Subscription',
      description:
        "Creates a subscription between an account and a portfolio.\n\n`trade_marker` is optional. Omitting it means `discretionary`. A discretionary subscription is rejected with 422 unless the correspondent's advisor is marked discretionary. Send `unsolicited` to create the subscription without that advisor flag. Existing subscriptions created before trade markers return `trade_marker: null` and their orders stay unmarked.",
    })
    .input(
      type({
        'account_id?': type('string').describe(
          'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
        ),
        'portfolio_id?': type('string').describe('Portfolio ID. Portfolio must be active'),
        'trade_marker?': TradeMarkerSchema.describe(
          "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
        ),
      }),
    )
    .output(PortfolioSubscriptionSchema),
  getV1RebalancingSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v1/rebalancing/subscriptions/{subscription_id}',
      tags: ['Rebalancing'],
      summary: 'Get Subscription by ID',
      description: 'Get a subscription by its ID.',
      successDescription: 'The portfolio subscription',
    })
    .input(type({ subscription_id: type('string') }))
    .output(PortfolioSubscriptionSchema),
  deleteV1RebalancingSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/rebalancing/subscriptions/{subscription_id}',
      tags: ['Rebalancing'],
      summary: 'Unsubscribe Account (Delete Subscription)',
      description: 'Deletes the subscription which stops the rebalancing of an account.',
      successStatus: 204,
    })
    .input(type({ subscription_id: type('string') })),
  getV1ReportingEodAggregatePositions: oc
    .route({
      method: 'GET',
      path: '/v1/reporting/eod/aggregate_positions',
      tags: ['Reporting'],
      summary: 'Retrieve Aggregate Positions',
      description:
        "This API endpoint provides reporting data to partners for aggregate common stock and crypto positions across their account base. Partners can view historical snapshots of their holding across their entire account base. Please note that this API utilizes an 8:00 pm (EST) cutoff which aligns with the end of the Securities extended hours trading session as well as Alpaca's 24 hour Crypto trading window. Additionally, the endpoint supports indexing to help the partner efficiently filter by key information including date and symbol while being able to include or remove firm accounts.",
      successDescription:
        'Array of objects, each object pertains to the date specified in the request and a unique asset. See parameters below. Notes: Returns an empty array for non-trading days, assets with no positions are omitted.',
    })
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'symbols?': type('string'),
        'firm_accounts?': type('string'),
      }),
    )
    .output(type(AggregatePositionResponseSchema).array()),
  getV1ReportingEodCashInterest: oc
    .route({
      method: 'GET',
      path: '/v1/reporting/eod/cash_interest',
      tags: ['Reporting', 'Cash Interest'],
      summary: 'Retrieve EOD Cash Interest Details',
      description:
        "This API retrieves a list of cash interest details for the given date(s) for a single account or all accounts. End-of-day (EOD) details are typically accessible after 8:00pm Eastern Time (ET) and reflect that day's ending state across cash balances, accrued interest, accrued fees, as well as additional ancillary details.",
      successDescription:
        'Successful response, returns a list of daily interest accruals and an optional next page token.',
    })
    .input(
      type({
        'account_id?': type('string.uuid'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'direction?': type("'asc' | 'desc'"),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'page_token?': type('string'),
      }),
    )
    .output(EoDCashInterestReportResponseSchema),
  getV1ReportingEodPositions: oc
    .route({
      method: 'GET',
      path: '/v1/reporting/eod/positions',
      tags: ['Reporting'],
      summary: 'Retrieve EOD Positions',
      description:
        "This API retrieves a comprehensive list of end-of-day positions for all accounts. End-of-day (EOD) positions are typically accessible after 4:00 am Eastern Time (ET) on the following day, providing a comprehensive view of the day's closing positions across all accounts.\nThis API currently only supports retrieving EOD positions for the last trading date.",
      successDescription:
        'Successful response containing the end-of-day positions for the specified accounts.',
    })
    .input(
      type({
        'account_id?': type('string.uuid'),
        'asset?': type('string'),
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_token?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'asof?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The date of the snapshot in the 'YYYY-MM-DD' format."),
        'next_page_token?': NextPageTokenSchema,
        'positions?': type({ '[string]': type(PositionSchema).array() }).describe(
          'A detailed map of account IDs to their respective positions.',
        ),
      }),
    ),
  postV1TestingIncomingWires: oc
    .route({
      method: 'POST',
      path: '/v1/testing/incoming_wires',
      tags: ['Funding'],
      summary: 'Simulate an Incoming Wire Transfer',
      description:
        "Simulate an incoming wire transfer to fund one of your accounts, without a real sending bank.\n\nThis endpoint is **only available in the sandbox environment**. Calling it in production returns `403`. In production, incoming wires are sent by the customer's bank and cannot be created through the API.\n\nIdentify the destination account by including an FFC (For Further Credit) string `FFC <correspondent>-<account_number>` in `wire_instructions`, where `<correspondent>` is your 4-character correspondent code and `<account_number>` is the account's 9-character account number.\n\n`currency` defaults to `USD` and must match the account's base currency. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`.\n\nThe wire is created with status `QUEUED` and processed asynchronously on the next worker run.",
      successDescription: 'The simulated incoming wire was created.',
    })
    .input(CreateSimulatedIncomingWireRequestSchema)
    .output(SimulatedIncomingWireSchema),
  getV1TradingAccountsAccountIdAccount: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/account',
      tags: ['Accounts'],
      summary: 'Retrieve Trading Details for an Account',
      description:
        'As a broker you can view more trading details about your users.\n\nThe response is a Trading Account model.',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(TradeAccountSchema),
  patchV1TradingAccountsAccountIdAccountConfigurations: oc
    .route({
      method: 'PATCH',
      path: '/v1/trading/accounts/{account_id}/account/configurations',
      tags: ['Trading'],
      summary: 'Update Trading Configurations for an Account',
      description:
        "You can also set the margin settings for your users' account by passing a PATCH request. By default any account with funds under $2,000 is set a margin multiplier of 1.0, and accounts with over $2,000 are set to 2.0.",
      successDescription:
        'Response will contain the account configuration settings for the account.',
    })
    .input(
      type({
        account_id: type('string'),
        'disable_overnight_trading?': type('boolean').describe(
          'If true, overnight trading is disabled.',
        ),
        'fractional_trading?': type('boolean').describe(
          'If true, account is able to participate in fractional trading',
        ),
        'max_margin_multiplier?': type('string').describe(
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
        ),
        'max_options_trading_level?': type('0 | 1 | 2 | 3').describe(
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
        'no_shorting?': type('boolean').describe('If true, account becomes long-only mode.'),
        'ptp_no_exception_entry?': type('boolean').describe(
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
        ),
        'suspend_trade?': type('boolean').describe('If true, new orders are blocked.'),
        'trade_confirm_email?': type("'all' | 'none'").describe(
          'all or none. If none, emails for order fills are not sent.',
        ),
      }),
    )
    .output(AccountConfigurationsSchema),
  getV1TradingAccountsAccountIdAccountPortfolioHistory: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/account/portfolio/history',
      tags: ['Portfolio History'],
      summary: 'Get Account Portfolio History',
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      successDescription: 'Successful response.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'period?': type('string'),
        'timeframe?': PortfolioHistoryTimeframeSchema,
        'intraday_reporting?': type("'market_hours' | 'extended_hours' | 'continuous'"),
        'start?': type('string'),
        'pnl_reset?': type("'no_reset' | 'per_day'"),
        'end?': type('string'),
        'extended_hours?': type('string'),
        'cashflow_types?': type('string'),
      }),
    )
    .output(PortfolioHistorySchema),
  getV1TradingAccountsAccountIdLimits: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/limits',
      tags: ['Trading'],
      summary: 'Retrieve real-time Trading Limits for an Account',
      description:
        'This endpoint is only available to accounts with the trading limits feature enabled, and not on JIT.\nThe daily trading limit is set at the correspondent level (or the account level) and is used as the limit for the total amount due to Alpaca on the date of settlement.\nThe limit in use returns the real time usage of this limit, based on the setup it uses the usage is calculated differently.\nIf the limit in use reaches the `daily_net_limit` or `available` is zero, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change.',
      successDescription:
        'Returns the trading limit set for the account and the real-time usage of the limit',
    })
    .input(type({ account_id: type('string') }))
    .output(AccountTradingLimitSchema),
  getV1TradingAccountsAccountIdOrders: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/orders',
      tags: ['Trading'],
      summary: 'Retrieve a List of Orders',
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.\n\nEndpoint defaults to open orders if no parameters are provided.',
      successDescription:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'status?': type("'open' | 'closed' | 'all'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asset_class?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'us_equity' | 'us_option' | 'crypto' | 'all'").array(),
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': type("'asc' | 'desc'"),
        'nested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'symbols?': type('string'),
        'qty_above?': type('string'),
        'qty_below?': type('string'),
        'subtag?': type('string'),
      }),
    )
    .output(type(OrderSchema).array()),
  postV1TradingAccountsAccountIdOrders: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/orders',
      tags: ['Trading'],
      summary: 'Create an Order for an Account',
      description:
        'Creating an order for your end customer. Each trading request must pass in the account_id in the URL.\n\n- Note that when submitting crypto orders, `market`, `limit` and `stop_limit` orders are supported while the supported `time_in_force` values are `gtc`, and `ioc`.\n- For equities and crypto we accept fractional orders as well with either `notional` or `qty` provided.\n- Note that submitting an options order is only available for partners who have been enabled for Options BETA.\n- For multi-leg options orders (`order_class: mleg`), `commission` is a per-contract rate charged on the option contracts in the strategy, and `commission_type: qty` is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission.\n- In case of Fixed Income, only `market` and `limit` order types with `day` `time_in_force` are supported, and order replacement is not supported.\nNote that submitting Fixed Income orders is only available for partners who have been enabled for Fixed Income.\n- Note that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.\n- For IPO indications of interest (`asset_class: "ipo"`), the `symbol` is the offering reference returned by [`GET /v1/ipos`](#operation/listIPOOfferings) (e.g. `FI111225`). IPO orders are notional-only (`notional` required, `qty` must be omitted), buy-side, `market` type, and `gtc` time_in_force. Indications of interest can be replaced or canceled while the offering is open via [`PATCH /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/replaceOrderForAccount) and [`DELETE /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/deleteOrderForAccount).',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'advanced_instructions?': AdvancedInstructionsSchema,
        'client_order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
          ),
        'commission?': type('string').describe('The commission you want to collect from the user.'),
        'commission_bps?': type('string').describe(
          '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
        ),
        'commission_type?': CommissionTypeSchema,
        'extended_hours?': type('boolean').describe(
          'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
        ),
        'instructions?': type('string'),
        'legs?': type(type(MLegOrderLegSchema).array())
          .and(type('unknown[] <= 4'))
          .describe('list of order legs (<= 4)'),
        'limit_price?': type('string').describe(
          'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
        ),
        'notional?': type('string').describe(
          'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
        ),
        'order_class?': OrderClassSchema,
        'position_intent?': PositionIntentSchema,
        'qty?': type('string').describe(
          '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
        ),
        'side?': OrderSideSchema,
        'source?': type('string'),
        'stop_loss?': type({ 'limit_price?': 'string', 'stop_price?': 'string' }).describe(
          'Takes in a string/number values for stop_price and limit_price',
        ),
        'stop_price?': type('string').describe('Required if type is stop or stop_limit'),
        'subtag?': type('string'),
        'swap_fee_bps?': type('string'),
        'symbol?': type('string').describe(
          'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
        ),
        'take_profit?': type({ 'limit_price?': 'string' }).describe(
          'Takes in a string/number value for limit_price',
        ),
        time_in_force: TimeInForceSchema,
        'trail_percent?': type('string').describe(
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        ),
        'trail_price?': type('string').describe(
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        ),
        type: OrderTypeSchema,
      }),
    )
    .output(OrderSchema),
  deleteV1TradingAccountsAccountIdOrders: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/orders',
      tags: ['Trading'],
      summary: 'Cancel all Open Orders For an Account',
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled.',
      successStatus: 207,
      successDescription:
        'HTTP 207 Multi-Status with body, which is an array of objects that include the order id, http status code and an order object for each cancellation request.',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(type(OrderClosedResponseSchema).array()),
  getV1TradingAccountsAccountIdOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/orders/{order_id}',
      tags: ['Trading'],
      summary: 'Retrieve an Order by its ID',
      description: 'Retrieves a single order for the given order_id.',
      successDescription: 'The requested Order object',
    })
    .input(type({ account_id: type('string.uuid'), order_id: type('string.uuid') }))
    .output(OrderSchema),
  deleteV1TradingAccountsAccountIdOrdersOrderId: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/orders/{order_id}',
      tags: ['Trading'],
      summary: 'Cancel an Open Order',
      description:
        'Attempts to cancel an open order. If the order is no longer cancelable (for example if the status is "filled"), the server will respond with status 422, and reject the request.\n\nUpon acceptance of the cancel request, it returns status 204.',
      successStatus: 204,
      successDescription: 'Success (No Content)',
    })
    .input(type({ account_id: type('string.uuid'), order_id: type('string.uuid') })),
  patchV1TradingAccountsAccountIdOrdersOrderId: oc
    .route({
      method: 'PATCH',
      path: '/v1/trading/accounts/{account_id}/orders/{order_id}',
      tags: ['Trading'],
      summary: 'Replace an Order',
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel found [here](https://docs.alpaca.markets/reference/subscribetotradev2sse).\n\nWhile an order is being replaced, the account\'s buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n\nNote that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.',
      successDescription: 'A new Order object with a new order_id',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        order_id: type('string.uuid'),
        'advanced_instructions?': AdvancedInstructionsSchema,
        'client_order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
          ),
        'limit_price?': type('string').describe(
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        ),
        'notional?': type('string').describe(
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        ),
        'qty?': type('string').describe(
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
        ),
        'stop_price?': type('string').describe(
          "Required if original order's `type` field was stop or stop_limit",
        ),
        'time_in_force?': TimeInForceSchema,
        'trail?': type('string').describe('The new value of the trail_price or trail_percent'),
      }),
    )
    .output(OrderSchema),
  postV1TradingAccountsAccountIdOrdersEstimation: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/orders/estimation',
      tags: ['Trading'],
      summary: 'Estimate an Order',
      description:
        "Order estimation endpoint will display, based on user's account balance, the estimated quantity and price they will receive for their notional order.\n\nFor LCT - customer's order will include the Alpaca swap_fee, while correspondent side swap_fee is configurable in the API call. Utilizing this API does not result in a real order and after the calculation - the user's buying power reverts to the previous state.\n\nResponses and Errors are the same as with the Orders API\n\nPlease note that the estimation is based on the market condition at the time of submission and a live order will differ. The output should be considered indicative.\n\n**Note:** This does not support Crypto or non-market orders at this time.",
    })
    .input(
      type({
        account_id: type('string'),
        'notional?': type('string'),
        'side?': OrderSideSchema,
        'swap_fee_bps?': type('number.integer'),
        'symbol?': type('string'),
        'time_in_force?': TimeInForceSchema,
        'type?': OrderTypeSchema,
      }),
    )
    .output(OrderSchema),
  getV1TradingAccountsAccountIdOrdersByClientOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/orders:by_client_order_id',
      tags: ['Trading'],
      summary: 'Retrieves a single order specified by the client order ID.',
      description: 'Retrieves a single order specified by the client order ID.',
      successDescription: 'Successfully retrieved the order matching the client_order_id.',
    })
    .input(type({ account_id: type('string.uuid'), client_order_id: type('string') }))
    .output(OrderSchema),
  getV1TradingAccountsAccountIdPositions: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/positions',
      tags: ['Trading'],
      summary: 'List Open Positions for an Account',
      description: 'List open positions for an account',
      successDescription: 'Success',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(type(PositionSchema).array()),
  deleteV1TradingAccountsAccountIdPositions: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/positions',
      tags: ['Trading'],
      summary: 'Close All Positions for an Account',
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      successStatus: 207,
      successDescription:
        'HTTP 207 Multi-Status with body; an array of objects that include the order id and http status code for each status request.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        'cancel_orders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PositionClosedResponseSchema).array()),
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetId: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/positions/{symbol_or_asset_id}',
      tags: ['Trading'],
      summary: 'Get an Open Position for account by Symbol or AssetId',
      description: "Retrieves the account's open position for the given symbol or asset_id.",
      successDescription: 'The requested Position object',
    })
    .input(type({ account_id: type('string.uuid'), symbol_or_asset_id: type('string') }))
    .output(PositionSchema),
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/positions/{symbol_or_asset_id}',
      tags: ['Trading'],
      summary: 'Close a Position for an Account',
      description:
        "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
    })
    .input(
      type({
        account_id: type('string.uuid'),
        symbol_or_asset_id: type('string'),
        'qty?': type('string'),
        'percentage?': type('string'),
      }),
    )
    .output(OrderSchema),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/positions/{symbol_or_contract_id}/do-not-exercise',
      tags: ['Trading'],
      summary: 'Do Not Exercise an Options Position',
      description:
        'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nDNE requests will be processed immediately once received. DNE requests submitted between market close and midnight will be rejected to avoid any confusion about when the instruction will take effect.\nTo cancel a DNE request or to submit an exercise instruction, please contact our support team.',
      successDescription: 'Successful Response',
    })
    .input(type({ account_id: type('string.uuid'), symbol_or_contract_id: type('string.uuid') }))
    .output(DoNotExerciseResponseSchema),
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/positions/{symbol_or_contract_id}/exercise',
      tags: ['Trading'],
      summary: 'Exercise an Options Position',
      description:
        'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        symbol_or_contract_id: type('string.uuid'),
        'commission?': type('string').describe(
          'The commission you want to collect from the user. (notional amount)',
        ),
        'qty?': type('string').describe(
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
        ),
      }),
    )
    .output(ExerciseResponseSchema),
  getV1TradingAccountsAccountIdWatchlists: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/watchlists',
      tags: ['Watchlist'],
      summary: 'Retrieve all Watchlists for an Account',
      description: 'Fetch a list of all watchlists currently in an account.',
    })
    .input(type({ account_id: type('string.uuid') }))
    .output(type(WatchlistWithoutAssetSchema).array()),
  postV1TradingAccountsAccountIdWatchlists: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/watchlists',
      tags: ['Watchlist'],
      summary: 'Create a New Watchlist for an Account',
      description: 'Returns the watchlist object',
      successDescription: 'Newly created watchlist',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        name: type('string').describe('The watchlist name'),
        symbols: type('string[]').describe(
          'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema),
  getV1TradingAccountsAccountIdWatchlistsWatchlistId: oc
    .route({
      method: 'GET',
      path: '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}',
      tags: ['Watchlist'],
      summary: 'Manage watchlists',
      description: 'Retrieve Watchlist by ID',
    })
    .input(type({ account_id: type('string.uuid'), watchlist_id: type('string.uuid') }))
    .output(WatchlistSchema),
  postV1TradingAccountsAccountIdWatchlistsWatchlistId: oc
    .route({
      method: 'POST',
      path: '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}',
      tags: ['Watchlist'],
      summary: 'Add an Asset to a Watchlist',
      description: 'Adds an asset to an existing watchlist.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        watchlist_id: type('string.uuid'),
        'symbol?': type('string').describe(
          'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema),
  putV1TradingAccountsAccountIdWatchlistsWatchlistId: oc
    .route({
      method: 'PUT',
      path: '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}',
      tags: ['Watchlist'],
      summary: 'Update a Watchlist',
      description:
        'Replace entirely the set of securities contained in the watchlist while optionally renaming it. Destructive operation.',
      successDescription: 'Updated watchlist.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        watchlist_id: type('string.uuid'),
        name: type('string').describe('The watchlist name'),
        symbols: type('string[]').describe(
          'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistId: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}',
      tags: ['Watchlist'],
      summary: 'Remove a Watchlist',
      description: 'Irrevocably delete a watchlist.',
      successDescription: 'Watchlist deleted.',
    })
    .input(type({ account_id: type('string.uuid'), watchlist_id: type('string.uuid') })),
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol: oc
    .route({
      method: 'DELETE',
      path: '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}/{symbol}',
      tags: ['Watchlist'],
      summary: 'Remove a Symbol from a Watchlist',
      description: 'Delete one entry for an asset by symbol name',
    })
    .input(
      type({ account_id: type('string'), watchlist_id: type('string'), symbol: type('string') }),
    ),
  getV1TransfersJitLedgerIdBalances: oc
    .route({
      method: 'GET',
      path: '/v1/transfers/jit/{ledger_id}/balances',
      tags: ['Funding'],
      summary: 'Retrieve JIT Ledger Balances',
      description: 'Returns an array of objects that correspond to each ledger account.',
    })
    .input(
      type({
        ledger_id: type('string'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'activity_amount?': type('string').describe(
          'The number of transactions related to the ledger during the specified date range ',
        ),
        'ending_balance?': type('string').describe('Ledger balance at the end of the date range'),
        'id?': type('string').describe('The ledger ID'),
        'ledger_name?': type('string').describe('The ledger name'),
        'ledger_no?': type('string').describe('The ledger account number'),
        'starting_balance?': type('string').describe(
          'Ledger balance at the beginning of the date range',
        ),
        'transactions?': type(TransactionSchema).array(),
      }),
    ),
  getV1TransfersJitLedgers: oc
    .route({
      method: 'GET',
      path: '/v1/transfers/jit/ledgers',
      tags: ['Funding'],
      summary: 'Retrieve JIT Ledgers',
      description:
        'Returns an array of objects that correspond to each ledger account, each of which contains the following attributes.',
    })
    .output(type(JITLedgerAccountSchema).array()),
  getV1TransfersJitLimits: oc
    .route({
      method: 'GET',
      path: '/v1/transfers/jit/limits',
      tags: ['Funding'],
      summary: 'Retrieve Daily Trading Limits',
      description:
        'The JIT Securities daily trading limit is set at the correspondent level and is used as the limit for the total amount due to Alpaca on the date of settlement. The limit in use returns the real time usage of this limit and is calculated by taking the net of trade and non-trade activity inflows and outflows. If the limit in use reaches the daily net limit, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change. The limit is reset at the start of every trading day at 8.00 PM ET',
      successDescription:
        'Returns the JIT Securities Daily Trading Limit Object based off of real time calculations.',
    })
    .output(DailyTradingLimitSchema),
  getV1TransfersJitReports: oc
    .route({
      method: 'GET',
      path: '/v1/transfers/jit/reports',
      tags: ['Funding'],
      summary: 'Retrieve JIT Reports',
      description:
        'Retrieves a JIT report for the requested report type and system date. By default, the report is returned inline. For large reports, use response_type=download_url to receive a temporary signed download URL.\n\nGenerated SDKs return the JSON response. To retrieve a report through an SDK, set response_type=download_url and download the file from `url`.\n',
      successDescription:
        'The report file when response_type is inline or omitted, or a temporary download link when response_type is download_url.',
    })
    .input(
      type({
        report_type: JITReportTypeSchema,
        system_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'asset_class?': type("'us_equity' | 'crypto'"),
        'response_type?': type("'inline' | 'download_url'"),
      }),
    )
    .output(JITReportDownloadURLSchema),
  getV1WalletsFeesEstimate: oc
    .route({
      method: 'GET',
      path: '/v1/wallets/fees/estimate',
      tags: ['Crypto Funding'],
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
    })
    .input(
      type({
        'asset?': type('string'),
        'from_address?': type('string'),
        'to_address?': type('string'),
        'amount?': type('string'),
      }),
    )
    .output(type({ 'fee?': 'string' })),
  getV1WalletsTravelRuleVasps: oc
    .route({
      method: 'GET',
      path: '/v1/wallets/travel-rule/vasps',
      tags: ['Crypto Funding'],
      summary: 'Search for VASPs',
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      successDescription:
        'Successful request. `vasps` lists each match and is an empty array when nothing matches.',
    })
    .input(
      type({
        'q?': type('string'),
        'emailDomain?': type('string'),
        'chainalysisName?': type('string'),
        'fields?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'order?': type('string').and(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
        'includeSubsidiaryVASPs?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(SearchVASPsResponseSchema),
  getV2beta1AccountsAccountIdEventsActivitiesEventId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{account_id}/events/activities/{event_id}',
      tags: ['Accounts'],
      summary: 'Get a single activity (V2) event by event_id ULID.',
      description:
        'Returns a single account activity (V2) event for the specified account by ULID `event_id`, delivered as a server-sent event message.\n\nThis is the single-event counterpart to the `subscribeToActivitiesSSE` streaming endpoint, intended for re-fetching an individual activity that was previously observed on the activities stream.',
      successDescription:
        'Returns a single activity v2 event, identified by the provided event_id  ULID.',
    })
    .input(
      type({
        account_id: type('string.uuid'),
        event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2beta1EventsActivities: oc
    .route({
      method: 'GET',
      path: '/v2beta1/events/activities',
      tags: ['Events'],
      summary: 'Subscribe to Activity Events (SSE)',
      description:
        'The Events API sends the real-time events and provides historical queries with SSE (Server Sent Events).\n\nThis endpoint streams events on account activities.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery parameter rules:\n- If `until` is specified, `since` is required.\n- If `until_id` is specified, `since_id` is required.\n- You cannot use `since` and `since_id` together.\nBehavior:\n- If `since` or `since_id` is not specified, this will not return any historic data.\n- If `until` or `until_id` is specified, stream will end at the specified point with status 200.\n\n---\n\nWarning: Currently, OAS-3 does not fully support responses from an SSE API.\n\nIn case the client code is generated from this OAS spec, please do not specify `since` and `until`, as the generated client may hang forever waiting for the response to end.\n\nIf you require the streaming capabilities, we recommend not using the generated clients for this specific endpoint until the OAS-3 standards define how to represent this behavior.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---',
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2CalendarMarket: oc
    .route({
      method: 'GET',
      path: '/v2/calendar/{market}',
      tags: ['Calendar'],
      summary: 'Get Market Calendar',
      description: 'This endpoint returns the market calendar.',
    })
    .input(
      type({
        market: MarketSchema,
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timezone?': type("'UTC'"),
      }),
    )
    .output(PublicCalendarRespSchema),
  getV2Clock: oc
    .route({
      method: 'GET',
      path: '/v2/clock',
      tags: ['Calendar'],
      summary: 'Get Market Clock',
      description:
        "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
    })
    .input(
      type({
        'markets?': type('string'),
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ClockRespSchema),
  getV2EventsAdminActions: oc
    .route({
      method: 'GET',
      path: '/v2/events/admin-actions',
      tags: ['Events'],
      summary: 'Subscribe to Admin Action Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nThis endpoint streams events related to administrative actions performed by our systems.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nWarning: Currently OAS-3 doesn't have full support for representing SSE style responses from an API.\n\nIn case the client code is generated from this OAS spec, don't specify a `since` and `until` there is a good chance the generated clients will hang forever waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific endpoint until the OAS-3 standards come to a consensus on how to represent this behavior in OAS-3.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---\n\n**Event Types**\n\n- **LegacyNote:** Old free text based admin notes\n- **Liquidation:** Event for a position liquidation which initialized by an admin\n- **TransactionCancel:** Event for a manually cancelled transaction\n- **AcatsStatus:** Event for a status change of an ACATS transfer (`type: acats_status_admin_event`, `category: acats`). Only sent to correspondents with ACATS API access.",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2EventsFundingStatus: oc
    .route({
      method: 'GET',
      path: '/v2/events/funding/status',
      tags: ['Events'],
      summary: 'Subscribe to Funding Status Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to funding status updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2EventsIpos: oc
    .route({
      method: 'GET',
      path: '/v2/events/ipos',
      tags: ['Events'],
      summary: 'Subscribe to IPO Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to IPO offering lifecycle updates as they happen - including new offerings, offering updates, prospectus availability, the 60-minute pricing window, account-scoped allocation results, and offering cancellations.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\n---\n\n**Event types**\n\nEach event has a `verb` field that determines the shape of `payload`. See the `IPOEvent` schema for the full payload structure for each verb.\n\n- `Offering` - initial publication of an offering (system-wide).\n- `OfferingUpdate` - update to a previously published offering (system-wide).\n- `Prospectus` - prospectus document is now available (system-wide).\n- `SixtyMinMail` - 60-minute pricing window has opened, no new orders accepted (system-wide).\n- `Allocation` - final allocation result for a specific account. **Account-scoped** - `account_id` and `correspondent` are populated.\n- `OfferingCancellation` - offering was cancelled. **No `payload` field is present.**\n\nUse the `offering_reference` field on each event to fetch the full offering metadata via [`GET /v1/ipos/{offering_reference}`](#operation/getIPOOffering).\n\n---\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\n\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2EventsJournalsStatus: oc
    .route({
      method: 'GET',
      path: '/v2/events/journals/status',
      tags: ['Events'],
      summary: 'Subscribe to Journal Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to journal status updates as they get processed by our backoffice.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nThere is no compatibility between /v1/events/journals/status and /v2/events/journals/status, the ids (ulid) are always different, and the number of events might also different\n\nPlease note that the new `/v2` endpoint, is the same as, and was originally available under `/v2beta1`.\nWe encourage all customers to adjust their codebase from that interim beta endpoint to the `/v2` stable endpoint.\nIn the near future we will setup permanent redirect from `/v2beta1` to `/v2` before we completely remove the beta endpoint.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'id?': type('string'),
      }),
    ),
  getV2EventsRebalancer: oc
    .route({
      method: 'GET',
      path: '/v2/events/rebalancer',
      tags: ['Events'],
      summary: 'Subscribe to Rebalancer Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nThis stream is correspondent-scoped and v2-only. A subscriber receives rebalancer events for their own correspondent. Every `event_id` is a ULID.\n\nYou can listen to portfolio status changes, portfolio run creation, and portfolio run status changes.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\n\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n- the `Last-Event-Id` request header, when present, is used as `since_id` and takes precedence over the `since_id` query parameter. Combining it with `since` returns an error, the same as sending `since` and `since_id` together.\n- `since` and `until` select events by the time encoded in `event_id` (when the event was emitted), not by `at`. To resume reliably, use `since_id` or `Last-Event-Id`.\n\n---\n\n**Event types**\n\n`event_type` selects the payload:\n\n- `portfolio.status_changed` carries the portfolio snapshot. Weights and rebalance conditions are included. `symbol` is always present on a weight and is `null` for cash.\n- `run.created` and `run.status_changed` both carry the full run snapshot: `id`, `account_id`, `portfolio_id`, `type`, `initiated_from`, `status`, `reason`, `created_at`, `updated_at`, `completed_at`, and `canceled_at`. `weights`, `orders`, `failed_orders`, and `skipped_orders` are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.\n- Run `status` on this stream is `QUEUED`, `IN_PROGRESS`, `CANCELED`, `ERROR`, `TIMEOUT`, `COMPLETED_ADJUSTED`, or `COMPLETED_SUCCESS`. `CANCELED_MID_RUN` is not sent.\n\n`correspondent` is not included in the event JSON.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2EventsSystem: oc
    .route({
      method: 'GET',
      path: '/v2/events/system',
      tags: ['Events'],
      summary: 'Subscribe to System Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to system event updates as they happen in our backend.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
  getV2EventsTrades: oc
    .route({
      method: 'GET',
      path: '/v2/events/trades',
      tags: ['Events', 'Trading'],
      summary: 'Subscribe to Trade Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to events related to trade updates. Most market trades sent during market hours are filled instantly; you can listen to limit order updates through this endpoint.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n\n---\n\n**Legacy trade events API deprecation**\n\nThe legacy v1 trade events endpoint has been fully deprecated and is no longer available. Use `/v2/events/trades` for all trade event integrations.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---\n\n**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the timestamp field changes for each type; the meanings have been specified here for which types the timestamp field will be present.\n\n- `accepted` Sent when an order is received and accepted by Alpaca\n- `pending_new` Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `new` Sent when an order has been routed to exchanges for execution.\n- `fill` Sent when your order has been completely filled.\n  - timestamp: The time at which the order was filled.\n- `partial_fill` Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - timestamp: The time at which the shares were filled.\n- `canceled` Sent when your requested cancellation of an order is processed.\n  - timestamp: The time at which the order was canceled.\n- `expired` Sent when an order has reached the end of its lifespan, as determined by the order's time in force value.\n  - timestamp: The time at which the order expired.\n- `done_for_day` Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced` Sent when your requested replacement of an order is processed.\n  - timestamp: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected` Sent when your order has been rejected.\n  - timestamp: The time at which the rejection occurred.\n- `held` For multi-leg orders, the secondary orders (stop loss, take profit) will enter this state while waiting to be triggered.\n- `stopped` Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel` Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace` Sent when the order is awaiting replacement.\n- `calculated` Sent when the order has been completed for the day - it is either filled or done_for_day - but remaining settlement calculations are still pending.\n- `suspended` Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected` Sent when the order replace has been rejected.\n- `order_cancel_rejected` Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled (\"busted\") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.",
      successDescription:
        'Connected. Events will now start streaming as long as you keep the connection open.',
    })
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
        'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      }),
    ),
}
