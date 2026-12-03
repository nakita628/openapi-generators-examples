import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountAttributesSchema,
  AccountDetailsResponseSchema,
  AccountRestrictionsResponseSchema,
  AccountStatusBulkResponseSchema,
  AccountStatusRequestSchema,
  AccountStatusResponseSchema,
  AccountSummaryResponseSchema,
  AchInstructionSchema,
  AdvancedOrderRejectSchema,
  AlertActivationResponseSchema,
  AlertCreationResponseSchema,
  AlertDeletionResponseSchema,
  AlertDetailsSchema,
  AlertsSchema,
  AlgosResponseSchema,
  AllocationGroupSchema,
  AllocationGroupsSchema,
  AllocationMethodSchema,
  AllocationResponseSchema,
  AmRequestStatusResponseSchema,
  AsynchronousInstructionResponseSchema,
  AsynchronousInstructionSetResponseSchema,
  Au10TixDetailResponseSchema,
  AvailableFundsResponseSchema,
  BondFiltersResponseSchema,
  BrokerageSessionInitRequestSchema,
  BrokerageSessionStatusSchema,
  BulkMultiStatusResponseSchema,
  CSVResponseSchema,
  CancelInstructionSchema,
  CashAnalyzerResponseSchema,
  CategoryTreeResponseSchema,
  ComboPositionResponseSchema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  ContractInfoSchema,
  ContractRulesSchema,
  CountrySchema,
  CreateBrowserSessionResponseSchema,
  CreateSessionResponseSchema,
  CurrencyPairsSchema,
  DeleteBankInstructionSchema,
  DeliveryOptionsSchema,
  DepositFundsInstructionSchema,
  DepositFundsPollingResponseSchema,
  DetailedContractInformationSchema,
  DisclaimerInfoSchema,
  DividendDTOSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  DynAccountSearchResponseSchema,
  EchoResponseSchema,
  EddaInstructionSchema,
  EnumerationResponseSchema,
  EnumerationTypeSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FeaturesSchema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  ForecastDetailsResponseSchema,
  ForecastMarketResponseSchema,
  ForecastRulesResponseSchema,
  ForecastSchedulesResponseSchema,
  FormFileResponseSchema,
  FyiEnableDeviceOptionSchema,
  FyiSettingsSchema,
  FyiVTSchema,
  GetAvailableStmtDatesResponseSchema,
  GetAvailableTaxFormsResponseSchema,
  GetAvailableTradeConfirmationDatesResponseSchema,
  GetBrokerListResponseSchema,
  GetInvestedAccountsSummarySchema,
  GetParticipatingListResponseSchema,
  GetStatementsResponseSchema,
  IndividualPositionArraySchema,
  IndividualPositionSchema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  IsaTransferInstructionSchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  IserverScannerParamsSchema,
  IserverScannerRunRequestSchema,
  IserverScannerRunResponseSchema,
  IserverSnapshotSchema,
  LedgerSchema,
  ListDetailsResponseSchema,
  LiveOrdersResponseSchema,
  LoginMessageRequestSchema,
  LoginMessageResponseSchema,
  MasterListIdsResponseSchema,
  MasterRestrictionsResponseSchema,
  MdFieldsSchema,
  ModelListResponseSchema,
  ModelPositionResponseSchema,
  ModelPresetsResponseSchema,
  ModelSummaryResponseSchema,
  NotificationReadAcknowledgeSchema,
  NotificationsSchema,
  OpenBankingInstructionSchema,
  OrderCancelSuccessSchema,
  OrderPreviewSchema,
  OrderReplyMessageSchema,
  OrderReplyNotFoundSchema,
  OrderStatusSchema,
  OrderSubmitErrorSchema,
  OrderSubmitSuccessSchema,
  PendingTasksResponseSchema,
  PerformanceResponseSchema,
  PnlPartitionedResponseSchema,
  Portfolio2PositionsSchema,
  PortfolioAllocationsSchema,
  PortfolioSummarySchema,
  PredefinedDestinationInstructionSchema,
  PresetsSchema,
  QueryBankInstructionResponseSchema,
  QueryBankInstructionSchema,
  QueryIRAContributionsResponseSchema,
  QueryIRAContributionsSchema,
  QueryRecentInstructionResponseSchema,
  QueryRecentInstructionsSchema,
  QueryRecentRecurringEventResponseSchema,
  QueryRecentRecurringEventsSchema,
  QueryRecurringInstructionsResponseSchema,
  QueryRecurringInstructionsSchema,
  QueryWithdrawableAmountsResponseSchema,
  QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
  QueryWithdrawableCashEquityResponseSchema,
  QueryWithdrawableCashEquitySchema,
  QueryWithdrawableFundsSchema,
  RebalanceAllocationPreviewSchema,
  RebalanceSubscriptionResponseSchema,
  RegistrationTasksResponseSchema,
  RequestDetailsRequestSchema,
  RequestDetailsResponseSchema,
  RequiredFormsRequestSchema,
  RequiredFormsResponseSchema,
  ResponseFileResponseSchema,
  RestrictionDetailsResponseSchema,
  RestrictionScopeResponseSchema,
  ScheduleResponseSchema,
  SecDefInfoResponseSchema,
  SecdefSearchResponseSchema,
  SetAccountResponseSchema,
  SignatureAndOwnersSchema,
  SingleOrderSubmissionRequestSchema,
  SingleWatchlistSchema,
  SsoValidateResponseSchema,
  StatusResponseSchema,
  StmtRequestSchema,
  StocksSchema,
  SubAccountsSchema,
  Subaccounts2ResponseSchema,
  SummaryMarketValueResponseSchema,
  SummaryOfAccountBalancesResponseSchema,
  SummaryOfAccountMarginResponseSchema,
  SynchronousInstructionResponseSchema,
  TaskActionResponseSchema,
  TaxFormRequestSchema,
  TaxFormResponseSchema,
  TaxVoucherDTOSchema,
  TickleResponseSchema,
  TokenResponseSchema,
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TradesResponseSchema,
  TradingScheduleSchema,
  TraditionalBankInstructionVerificationSchema,
  TransactionsResponseSchema,
  TrsrvSecDefResponseSchema,
  TwsInvestDivestResponseSchema,
  TypecodesSchema,
  UserAccountsResponseSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  UtcDateTimeSchema,
  WatchlistDeleteSuccessSchema,
  WatchlistsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from './components'

export const contract = {
  getGwApiV1Accounts: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts',
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Processed Application',
      description:
        'Retrieve the application request and IBKR response data based on IBKR accountId or externalId. Only available for accounts that originate via API<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription:
        'Retrieve the application request and IBKR response data based on IBKR accountId or externalId. Only available for accounts that originate via API',
    })
    .input(type({ 'accountId?': type('string'), 'externalId?': type('string') }))
    .output(type(FileDetailsResponseSchema).or(ResponseFileResponseSchema)),
  postGwApiV1Accounts: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/accounts',
      tags: ['Account Management Accounts'],
      summary: 'Create Account',
      description:
        'Submit account application. This will create brokerage account for the end user.<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription:
        'Submit account application. This will create brokerage account for the end user.',
    })
    .output(StatusResponseSchema),
  patchGwApiV1Accounts: oc
    .route({
      method: 'PATCH',
      path: '/gw/api/v1/accounts',
      tags: ['Account Management Accounts'],
      summary: 'Update Account',
      description:
        'Update information for an existing accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Update information for an existing accountId',
    })
    .output(StatusResponseSchema),
  postGwApiV1AccountsDocuments: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/accounts/documents',
      tags: ['Account Management Accounts'],
      summary: 'Submit General Agreements And Disclosures',
      description:
        'Provides mechanism to submit Agreements and Disclosures to IBKR once a day instead of with each application. We store these documents on the servers and will use them for new application requests submitted that day.<ul><li>Documents will need to be submitted once a day (before the Applications are submitted). PDFs will be displayed and submitted as is- no changes/edits will be made to the actual PDF files.</li><li>This end-point will not process any Tax Form Documents. Tax Form document should be submitted with every application</li><li>If submitted in the morning, you only need to include the Tax Form attachment for each applicant. Otherwise, you will need to include PDFs with each application (Create Account).</li></ul><br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Submit standard agreements and disclosures',
    })
    .output(StatusResponseSchema),
  getGwApiV1AccountsAccountIdTasks: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/{accountId}/tasks',
      tags: ['Account Management Accounts'],
      summary: 'Get Registration Tasks',
      description:
        'Query registration tasks assigned to account and pending tasks that are required for account approval<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription:
        'Query registration tasks assigned to account and pending tasks that are required for account approval',
    })
    .input(type({ accountId: type('string'), 'type?': type("'pending' | 'registration'") }))
    .output(type(RegistrationTasksResponseSchema).or(PendingTasksResponseSchema)),
  postGwApiV1AccountsAccountIdTasks: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/accounts/{accountId}/tasks',
      tags: ['Account Management Accounts'],
      summary: 'Assign Tasks',
      description:
        'Task can be assigned from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Task can be assigned from this api',
    })
    .input(type({ accountId: type('string') }))
    .output(type(TaskActionResponseSchema).array()),
  patchGwApiV1AccountsAccountIdTasks: oc
    .route({
      method: 'PATCH',
      path: '/gw/api/v1/accounts/{accountId}/tasks',
      tags: ['Account Management Accounts'],
      summary: 'Update Tasks Status',
      description:
        'Task status can be updated from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Task status can be updated from this api',
    })
    .input(type({ accountId: type('string') }))
    .output(type(TaskActionResponseSchema).array()),
  postGwApiV1BalancesQuery: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/balances/query',
      tags: ['Third Parties Cash Balances'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal and account equity value by accountId<br><br>**Scope**: `balances.read`<br>**Security Policy**: `Signed JWT`',
      successStatus: 201,
      successDescription: 'Instruction successfully created and processed synchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'QUERY_WITHDRAWABLE_CASH_EQUITY'"),
        instruction: QueryWithdrawableCashEquitySchema,
      }),
    )
    .output(QueryWithdrawableCashEquityResponseSchema),
  postGwApiV1BankInstructions: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/bank-instructions',
      tags: ['Account Management Banking'],
      summary: 'Manage Bank Instructions',
      description:
        "Create or delete bank instructions by accountId. ACH, Open Banking, Withdrawal (against an existing Open Banking deposit), Traditional Bank Instruction Verification, Predefined Destination, and eDDA are supported for 'Create'.<br><br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`",
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        ),
        instruction: type(
          type(
            type(
              type(
                type(
                  type(TraditionalBankInstructionVerificationSchema).or(AchInstructionSchema),
                ).or(OpenBankingInstructionSchema),
              ).or(WithdrawalBankInstructionSchema),
            ).or(DeleteBankInstructionSchema),
          ).or(PredefinedDestinationInstructionSchema),
        ).or(EddaInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV1BankInstructionsQuery: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/bank-instructions/query',
      tags: ['Account Management Banking'],
      summary: 'View Bank Instructions',
      description:
        'View active bank instructions for an accountId.<br><br>**Scope**: `bank-instructions.read`<br>**Security Policy**: `Signed JWT`',
      successStatus: 201,
      successDescription: 'Instruction successfully created and processed synchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'QUERY_BANK_INSTRUCTION' | 'QUERY_RECENT_RECURRING_EVENTS' | 'QUERY_RECURRING_INSTRUCTIONS'",
        ),
        instruction: type(type(QueryBankInstructionSchema).or(QueryRecentRecurringEventsSchema)).or(
          QueryRecurringInstructionsSchema,
        ),
      }),
    )
    .output(
      type(type(QueryRecentRecurringEventResponseSchema).or(QueryBankInstructionResponseSchema)).or(
        QueryRecurringInstructionsResponseSchema,
      ),
    ),
  postGwApiV1BankInstructionsBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/bank-instructions:bulk',
      tags: ['Account Management Banking'],
      summary:
        'Creates Multiple Banking Instructions(ach, Open-banking, Withdrawal, Delete, Traditional-bank-instruction-verification, Predefined-destination-instruction, Edda)',
      description: '<br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        ),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1EchoSignedJwt: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/echo/signed-jwt',
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With Signed JWT Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Returns a JSON object containing the request parameters.',
    })
    .output(EchoResponseSchema),
  postGwApiV1ExternalAssetTransfers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/external-asset-transfers',
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (ACATS, ATON, FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- ACATS, ATON, Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER' | 'ISA_TRANSFER'",
        ),
        instruction: type(
          type(
            type(type(FopInstructionSchema).or(DwacInstructionSchema)).or(
              ComplexAssetTransferInstructionSchema,
            ),
          ).or(ExternalPositionTransferSchema),
        ).or(IsaTransferInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV1ExternalAssetTransfersBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/external-asset-transfers:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        ),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1ExternalCashTransfers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/external-cash-transfers',
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Externally',
      description:
        'Initiate request to deposit or withdrawal between IBKR account and bank account. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'DEPOSIT' | 'WITHDRAWAL'"),
        instruction: type(DepositFundsInstructionSchema).or(WithdrawFundsInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV1ExternalCashTransfersQuery: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/external-cash-transfers/query',
      tags: ['Account Management Banking'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal with and without margin loan by accountId<br><br>**Scope**: `transfers.read`<br>**Security Policy**: `Signed JWT`',
      successStatus: 201,
      successDescription: 'Instruction successfully created and processed synchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'QUERY_WITHDRAWABLE_FUNDS' | 'QUERY_IRA_CONTRIBUTIONS'"),
        instruction: type(QueryWithdrawableFundsSchema).or(QueryIRAContributionsSchema),
      }),
    )
    .output(
      type(QueryWithdrawableAmountsResponseSchema).or(
        QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
      ),
    ),
  postGwApiV1ExternalCashTransfersBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/external-cash-transfers:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Cash Transfers (Deposit And Withdraw Fund)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'DEPOSIT' | 'WITHDRAWAL'"),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1InstructionsCancel: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/instructions/cancel',
      tags: ['Account Management Banking'],
      summary: 'Cancel Request',
      description:
        'Cancel request by instructionId.<br><br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 201,
      successDescription: 'Instruction successfully created and processed synchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'CANCEL_INSTRUCTION'"),
        instruction: CancelInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema),
  postGwApiV1InstructionsCancelBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/instructions/cancel:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Cancel Instructions',
      description: '<br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'CANCEL_INSTRUCTION'"),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1InstructionsQuery: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/instructions/query',
      tags: ['Account Management Banking'],
      summary: 'Get Transaction History',
      description:
        'Query list of recent transactions (up to 30 days) based on accountId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'QUERY_RECENT_INSTRUCTIONS'"),
        instruction: QueryRecentInstructionsSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV1InternalAssetTransfers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/internal-asset-transfers',
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Internally',
      description:
        'Transfer positions internally between two accounts with Interactive Brokers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'INTERNAL_POSITION_TRANSFER'"),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV1InternalAssetTransfersBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/internal-asset-transfers:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Asset Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'INTERNAL_POSITION_TRANSFER'"),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1InternalCashTransfers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/internal-cash-transfers',
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Internally',
      description:
        'Transfer cash internally between two accounts with Interactive Brokers.<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 201,
      successDescription:
        'Creates a new instruction synchronously, e.g., for Internal Cash Transfer w/o dateTimeToOccur',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'INTERNAL_CASH_TRANSFER'"),
        instruction: InternalCashTransferInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema),
  postGwApiV1InternalCashTransfersBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/internal-cash-transfers:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Cash Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type("'INTERNAL_CASH_TRANSFER'"),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postGwApiV1Restrictions: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/restrictions',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Apply PTC CSV',
      description:
        'Applies previously verified CSV changes. Requires two tokens:\n\n**Authorization header** — RS256-signed JWT containing an `accountId` claim, used to identify the master account. A missing or invalid token does not return HTTP 401; the request proceeds and fails at validation with `success: false`.\n\n**Request body** — a separate RS256-signed JWT (validity: 1 minute) whose payload contains the request claims (`userName`, `requestId`, `payload`, and optionally `isEmpTrack`). The `requestId` must match a prior successful `/csv/v2/verify` call.\n\nFailures that occur before the body JWT payload is parsed (inactive token, missing payload) return `success: false` without a `requestId` field.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      successDescription:
        'Always HTTP 200. Inspect the `success` field to determine the outcome. All failure conditions — authentication, authorization, validation, and internal errors — return `success: false`.',
    })
    .output(CSVResponseSchema),
  postGwApiV1RestrictionsVerify: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/restrictions/verify',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Verify PTC CSV',
      description:
        'Validates CSV content without applying changes. Must be called before `/csv/v2/apply` with the same `requestId`.\n\nThe master account identity is resolved from the `accountId` claim in the Authorization header JWT. Do not include `masterAcctId` in the request body.\n\nA missing or invalid Authorization header does not return HTTP 401. The request proceeds and fails at validation with `success: false, message: "Master account not specified and not emp track"` unless `isEmpTrack: T` is set in the body.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      successDescription:
        'Always HTTP 200. Inspect the `success` field to determine the outcome. All failure conditions — authentication, authorization, validation, and internal errors — return `success: false`.',
    })
    .output(CSVResponseSchema),
  postGwApiV1SsoBrowserSessions: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/sso-browser-sessions',
      tags: ['Authorization SSO Browser Sessions'],
      summary: 'Create SSO Browser Session.',
      description:
        '<br>**Scope**: `sso-browser-sessions.write`<br>**Security Policy**: `Signed JWT`',
      successDescription:
        'Create a Single Sign On (SSO) to access the IBKR hosted portal (White Branded).',
    })
    .output(CreateBrowserSessionResponseSchema),
  postGwApiV1SsoSessions: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/sso-sessions',
      tags: ['Authorization SSO Sessions'],
      summary: 'Create A New SSO Session On Behalf Of An End-user.',
      description: '<br>**Scope**: `sso-sessions.write`<br>**Security Policy**: `Signed JWT`',
      successDescription:
        'Returns a JSON object containing a reference to the newly created SSO session.',
    })
    .output(CreateSessionResponseSchema),
  postGwApiV1Statements: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/statements',
      tags: ['Account Management Reports'],
      summary: 'Generates Statements In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.read` OR `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Returns a JSON object containing the relevant statement.',
    })
    .input(StmtRequestSchema)
    .output(GetStatementsResponseSchema),
  postGwApiV1TaxDocuments: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/tax-documents',
      tags: ['Account Management Reports'],
      summary: 'Fetch Tax Forms In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Returns a JSON object containing the relevant Tax Form.',
    })
    .input(TaxFormRequestSchema)
    .output(TaxFormResponseSchema),
  postGwApiV1TaxVouchers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/tax-vouchers',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Create Tax Voucher Requests',
      description:
        'Creates tax voucher requests from a signed JWT payload. The request body must be a signed OAuth2 JWT (text/plain) whose decoded payload contains the list of tax voucher requests.<br><br>**Scope**: `tax-vouchers.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Tax voucher requests created successfully',
    })
    .output(type(TaxVoucherDTOSchema).array()),
  postGwApiV1TradeConfirmations: oc
    .route({
      method: 'POST',
      path: '/gw/api/v1/trade-confirmations',
      tags: ['Account Management Reports'],
      summary: 'Fetch Trade Confirmations In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Returns a JSON object containing the relevant Trade Confirmation.',
    })
    .input(TradeConfirmationRequestSchema)
    .output(TradeConfirmationResponseSchema),
  postGwApiV2ExternalAssetTransfers: oc
    .route({
      method: 'POST',
      path: '/gw/api/v2/external-asset-transfers',
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts request to create a new instruction asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        ),
        instruction: type(
          type(type(FopInstructionV2Schema).or(DwacInstructionV2Schema)).or(
            ComplexAssetTransferInstructionV2Schema,
          ),
        ).or(ExternalPositionTransferV2Schema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema),
  postGwApiV2ExternalAssetTransfersBulk: oc
    .route({
      method: 'POST',
      path: '/gw/api/v2/external-asset-transfers:bulk',
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      successStatus: 202,
      successDescription: 'Accepts all instructions in Bulk request to create them asynchronously',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionType: type(
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        ),
        instructions: type('unknown[]'),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema),
  postOauth2ApiV1Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/api/v1/token',
      tags: ['Authorization Token'],
      summary: 'Create Access Token',
      description: 'Generate OAuth 2.0 access tokens based on request parameters.',
      successDescription: 'Returns a token response.',
    })
    .output(TokenResponseSchema),
  postV1ApiFaFaPresetGet: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/fa-preset/get',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Model Preset',
      description: 'Get the preset behavior for model rebalancing.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(ModelPresetsResponseSchema),
  postV1ApiFaFaPresetSave: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/fa-preset/save',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Preset',
      description: 'Set the preset behavior for models.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(ModelPresetsResponseSchema)
    .output(
      type({
        'error?': type('string').describe('Report the behavior when attempting to save.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    ),
  postV1ApiFaIsFullMaster: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/is-full-master',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Is Full Master Account',
      description:
        'Determine whether the authenticated advisor account is a full master account (i.e. has full authority to create and manage models, invest sub-accounts, and submit transfers).\nNOTE - This endpoint does not accept a `model` parameter. Supplying one has been observed to return `400 Bad Request` on live traffic.\n',
      successDescription: 'Successfully retrieved the full-master status of the account.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(
      type({
        'isFullMaster?': type('boolean').describe(
          'True if the authenticated advisor is a full master account.',
        ),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    ),
  postV1ApiFaModelAccountsDetails: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/accounts-details',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Models Accounts',
      description: 'Request all accounts held within a model.',
      successDescription: 'Successfully retrieve account details of in a model.',
    })
    .input(
      type({
        'calcPnls?': type('boolean').describe('Determine if Profit and Loss values'),
        'model?': type('string').describe('Request model to pull account details from.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(
      type({
        'accountInfoList?': type(
          type({
            'account?': type('string').describe('Account identifier.'),
            'accountImbalance?': type('string').describe(
              "Account's imbalance from the target allocation.",
            ),
            'alias?': type('string').describe('Account alias.'),
            'baseCcyAccount?': type('string').describe('Base currency of the account.'),
            'costBasis?': type('string').describe('Cost basis.'),
            'exchangeRate?': type('number').describe(
              'Exchange rate of the account base currency to the model base currency.',
            ),
            'nlv?': type('string').describe('The net liquidation value of the instrument.'),
            'numInstrumentsOutsideRange?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The number of instruments held by the account outside of the alloted range from the presets.',
              ),
            'unrealizedPnL?': type('string').describe(
              'The unrealized profit and loss of the model within the account.',
            ),
          }),
        )
          .array()
          .describe('Collection of accounts held in the model.'),
        'baseCcyMaster?': type('string').describe('Base currency of the model.'),
        'model?': type('string').describe('Model retrieving accounts from.'),
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier for the request.'),
      }),
    ),
  postV1ApiFaModelCashAnalyzer: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/cash-analyzer',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Model Cash Analyzer',
      description:
        'Run the model cash analyzer to review pending cash transfers, FX conversion orders, and any margin warnings that would result from the currently pending model allocation plan.\n',
      successDescription: 'Successfully retrieved the cash analyzer summary.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(CashAnalyzerResponseSchema),
  postV1ApiFaModelInvestDivest: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/invest-divest',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Invest Account Into Model',
      description:
        'Submit invest or divest instructions for one or more accounts into a **single** destination model, with a **per-account** cash amount. Each entry in `accountList` pairs an account identifier with the individual `amtToInvest` value applied to that account (positive to invest, negative to divest).\n\nConstraints and comparison to `/fa/model/tws-invest-divest`:\n * Only a **single model** may be targeted per request (the top-level `model`\n   field). To invest into multiple models in one call, use\n   `/fa/model/tws-invest-divest` and its `modelList`.\n * The model must be denominated in a **single currency**; multi-currency\n   models are not supported by this endpoint. Use `/fa/model/tws-invest-divest`\n   for models holding instruments across multiple currencies.\n * FA pre-trade allocation **groups are not supported** here â€” each account\n   and its individual investment amount must be listed explicitly in\n   `accountList`.\n * Because each account is listed individually, this endpoint allows a\n   **different investment amount per account**. `/fa/model/tws-invest-divest`,\n   by contrast, splits a single `amtToInvest` equally across accounts when a\n   `group` or `accountList` is used.\n',
      successDescription: 'Successfully submitted model investment.',
    })
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to invest accounts into.'),
        'accountList?': type(
          type({
            'account?': type('string').describe('Account identifier to invest.'),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest in the model from the account.',
            ),
          }),
        )
          .array()
          .describe('Collection of accounts to invest in a model.'),
      }),
    )
    .output(
      type({
        'reqID?': type('string').describe('Request identifier to uniquely track a request.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    ),
  postV1ApiFaModelInvestDivestPositions: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/invest-divest-positions',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Summary Of Accounts Invested In The Model',
      description:
        'Request the list of all accounts already invested in the provided model and a summary of their investment.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Define the model to retrieve accounts from.'),
        'subscriptionStatus?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Describes if the model is in polling mode.'),
      }),
    )
    .output(GetInvestedAccountsSummarySchema),
  postV1ApiFaModelList: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/list',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request All Models',
      description: 'Retrieve summaries for all models under the advisor account.',
      successDescription: 'Successfully retrieve the model list',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(ModelListResponseSchema),
  postV1ApiFaModelPositions: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/positions',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Positions',
      description: 'Request all positions held within the model.',
      successDescription: 'Successfully retrieve position details',
    })
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
        'sortField?': type(
          "'actual' | 'actualRangeMax' | 'actualRangeMin' | 'ccy' | 'conid' | 'dlv' | 'instrumentImbalance' | 'instrument' | 'mismatchType' | 'mv' | 'position' | 'target'",
        ).describe(
          "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
        ),
        'sortDirection?': type("'ASC' | 'DESC'").describe(
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of positions to return.'),
      }),
    )
    .output(ModelPositionResponseSchema),
  postV1ApiFaModelRebalanceToExistingTargets: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/rebalance/to-existing-targets',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Existing Targets',
      description:
        'Rebalance the specified model back to its currently saved target allocations. The response returns a subscription key that is used to poll for the resulting allocation preview via the standard subscription workflow.\n',
      successDescription: 'Successfully submitted rebalance-to-existing-targets request.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema),
  postV1ApiFaModelRebalanceToNewTargets: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/rebalance/to-new-targets',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To New Targets',
      description:
        'Rebalance the specified model to a brand-new set of target position and cash allocations supplied on the request. The full replacement target set is submitted; the response returns a subscription key for polling the resulting allocation preview.\n',
      successDescription: 'Successfully submitted rebalance-to-new-targets request.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of position targets for the model.'),
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code of the cash target (ISO 4217).'),
            'target?': type('number').describe(
              'Target allocation for the currency, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the cash target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe('Full replacement list of currency cash targets for the model.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      }),
    )
    .output(RebalanceSubscriptionResponseSchema),
  postV1ApiFaModelRebalanceToSpecificTargets: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/rebalance/to-specific-targets',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Specific Targets',
      description:
        'Rebalance the specified model by overriding only the supplied position targets, leaving all other model targets unchanged. Unlike `to-new-targets`, this endpoint returns the fully computed allocation preview inline (allocations, allocation totals, transfer plan, and warnings/errors) rather than a subscription key.\n',
      successDescription: 'Successfully retrieved the rebalance allocation preview.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        model: type('string').describe('Name of the model to rebalance.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to target.'),
            'target?': type('number').describe(
              'Target allocation for the instrument, expressed as a fraction of the model.',
            ),
            'locked?': type('boolean').describe(
              'Whether the target is locked and should not be adjusted by the rebalancer.',
            ),
          }),
        )
          .array()
          .describe(
            'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          ),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(RebalanceAllocationPreviewSchema),
  postV1ApiFaModelSave: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/save',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Allocations',
      description: "Create or Modify a model's target positions.",
      successDescription: 'Successfully saved a model',
    })
    .input(
      type({
        cashTargets: type(
          type({
            'ccy?': type('string').describe('Currency code to hold positions.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('Array target cash objects'),
        desc: type('string').describe(
          'Personal description of model to read in IBKR GUI elements.',
        ),
        isStatic: type('boolean').describe(
          'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
        ),
        model: type('string').describe('Name of your model.'),
        positionTargets: type(
          type({
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier, conid, to designate which security to hold.'),
            'target?': type('number').describe(
              'Percentage of model to distribute to the given currency.',
            ),
          }),
        )
          .array()
          .describe('List containing all contracts to hold in the model.'),
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
      }),
    )
    .output(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    ),
  postV1ApiFaModelSubmitTransfers: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/submit-transfers',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit Transfers',
      description:
        "Submit all pending orders to the models. This is similar to the Model page's Submit All Orders selection.",
      successDescription: 'Successfully transmit all orders.',
    })
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'fpOrderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
          ),
      }),
    )
    .output(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    ),
  postV1ApiFaModelSummary: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/summary',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Summary',
      description: 'Request a summary for a single model.',
      successDescription: 'Successfully retrieve model summary.',
    })
    .input(
      type({
        'reqID?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'model?': type('string').describe('Name of your model.'),
      }),
    )
    .output(ModelSummaryResponseSchema),
  postV1ApiFaModelTwsInvestDivest: oc
    .route({
      method: 'POST',
      path: '/v1/api/fa/model/tws-invest-divest',
      tags: ['Trading FA Model Portfolios'],
      summary: 'TWS Invest / Divest',
      description:
        'Submit TWS-style invest or divest instructions across **one or more destination models** for a set of accounts. Positive `amtToInvest` values invest cash into the target model; negative values divest. The response returns the resulting allocation plan and cash transfers between the source cash pool and each destination model.\n\nThe set of accounts to invest can be specified in one of three **mutually exclusive** ways:\n * `account` - a single U-account identifier\n   (e.g. `"account": "DU12349"`).\n * `accountList` - an explicit list of U-account identifiers\n   (e.g. `"accountList": ["DU12349", "DU12350", "DU12351"]`).\n * `group` - the name of an FA pre-trade allocation group\n   (e.g. `"group": "Group1"`), or `"All"` to include every account under the\n   advisor. When `accountList` or `group` is used, each `amtToInvest` value is\n   **divided equally** across the resolved accounts.\n\n\nFeature comparison vs. `/fa/model/invest-divest`:\n * `tws-invest-divest` supports models denominated in **multiple currencies**;\n   `invest-divest` supports only single-currency models.\n * `tws-invest-divest` accepts **multiple destination models** per request\n   (via `modelList`); `invest-divest` targets a single model per request.\n * `invest-divest` allows a **different investment amount per account**\n   because each account is listed individually with its own `amtToInvest`.\n   FA pre-trade allocation groups are not supported by `invest-divest`.\n * When `tws-invest-divest` uses `group` or `accountList`, the single\n   `amtToInvest` is split **equally** across all resolved accounts.\n',
      successDescription: 'Successfully computed the invest/divest allocation plan.',
    })
    .input(
      type({
        reqID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Request identifier to uniquely track a request.'),
        'account?': type('string').describe(
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
        ),
        'accountList?': type('string[]').describe(
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
        ),
        'group?': type('string').describe(
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
        ),
        modelList: type(
          type({
            'investCurrency?': type('string').describe(
              'Currency (ISO 4217) of the invest/divest amount.',
            ),
            'amtToInvest?': type('number').describe(
              'Amount of cash to invest into the model. Use a negative value to divest.',
            ),
            'model?': type('string').describe(
              'Destination model for the invest/divest instruction.',
            ),
          }),
        )
          .array()
          .describe('List of invest/divest instructions, one per model destination.'),
        'subscriptionKey?': type('string').describe(
          'Subscription key. Send an empty string on the initial request.',
        ),
      }),
    )
    .output(TwsInvestDivestResponseSchema),
  postV1ApiFyiDeliveryoptionsDevice: oc
    .route({
      method: 'POST',
      path: '/v1/api/fyi/deliveryoptions/device',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Delivery To A Device',
      description: 'Choose whether a particular device is enabled or disabled.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(FyiEnableDeviceOptionSchema)
    .output(FyiVTSchema),
  postV1ApiFyiSettingsTypecode: oc
    .route({
      method: 'POST',
      path: '/v1/api/fyi/settings/{typecode}',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Modify FYI Notifications',
      description: 'Enable or disable group of notifications by the specific typecode.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(
      type({
        typecode: TypecodesSchema,
        'enabled?': type('boolean').describe('the notification should be enabled or disabled.'),
      }),
    )
    .output(FyiVTSchema),
  postV1ApiIserverAccount: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account',
      tags: ['Trading Accounts'],
      summary: 'Switch Selected Account',
      description:
        'Switch the active account for how you request data. Only available for financial advisors and multi-account structures.\n',
      successDescription: 'Validates the account swapped to.',
    })
    .input(
      type({
        'acctId?': type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    )
    .output(SetAccountResponseSchema),
  getV1ApiIserverAccountAllocationGroup: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/allocation/group',
      tags: ['Trading FA Allocation Management'],
      summary: 'List All Allocation Groups',
      description:
        "Retrieves a list of all of the advisor's allocation groups. This describes the name of the allocation group, number of subaccounts within the group, and the method in use for the group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n",
      successDescription:
        'Returns the "data" array, which contains all allocation groups under the advisor account.',
    })
    .output(AllocationGroupsSchema),
  postV1ApiIserverAccountAllocationGroup: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/allocation/group',
      tags: ['Trading FA Allocation Management'],
      summary: 'Add Allocation Group',
      description:
        'Add a new allocation group. This group can be used to trade in place of the {accountId} for the /v1/api/iserver/account/{accountId}/orders endpoint.',
      successDescription: 'Returns a confirmation that the modification was successful.',
    })
    .input(
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  putV1ApiIserverAccountAllocationGroup: oc
    .route({
      method: 'PUT',
      path: '/v1/api/iserver/account/allocation/group',
      tags: ['Trading FA Allocation Management'],
      summary: 'Modify Allocation Group',
      description: 'Modify an existing allocation group.',
      successDescription: 'Returns a confirmation that the modification was successful.',
    })
    .input(
      type({
        name: type('string').describe(
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        ),
        'prev_name?': type('string').describe(
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
        ),
        accounts: type(
          type({
            name: type('string').describe('The accountId of a given sub-account.'),
            'amount?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
          }),
        )
          .array()
          .describe(
            'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          ),
        default_method: AllocationMethodSchema,
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postV1ApiIserverAccountAllocationGroupDelete: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/allocation/group/delete',
      tags: ['Trading FA Allocation Management'],
      summary: 'Delete An Allocation Group',
      description:
        'Deletes a previously created allocation group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      successDescription: 'Returns a confirmation that the modification was successful.',
    })
    .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
    .output(type({ 'success?': 'boolean' })),
  postV1ApiIserverAccountAllocationGroupSingle: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/allocation/group/single',
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Single Allocation Group',
      description:
        'Retrieves the configuration of a single account group.  This describes the name of the allocation group, the specific accounts contained in the group, and the allocation method in use along with any relevant quantities. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      successDescription: 'Returns details of the allocation group.',
    })
    .input(type({ name: type('string').describe('Name of an existing allocation group.') }))
    .output(AllocationGroupSchema),
  getV1ApiIserverAccountAllocationPresets: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/allocation/presets',
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Allocation Presets',
      description:
        'Retrieve the preset behavior for allocation groups for specific events. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      successDescription: 'Successfully retrieve preset details',
    })
    .output(PresetsSchema),
  postV1ApiIserverAccountAllocationPresets: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/allocation/presets',
      tags: ['Trading FA Allocation Management'],
      summary: 'Set Allocation Preset',
      description: 'Set the preset behavior for new allocation groups for specific events.',
      successDescription: 'Successfully retrieve preset details',
    })
    .input(PresetsSchema)
    .output(
      type({
        'success?': type('boolean').describe(
          'Signifies that the request was successfully submitted.',
        ),
      }),
    ),
  postV1ApiIserverAccountAccountIdAlert: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{accountId}/alert',
      tags: ['Trading Alerts'],
      summary: 'Create Or Modify Alert',
      description: 'Endpoint used to create a new alert, or modify an existing alert.',
      successDescription:
        'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
    })
    .input(
      type({
        accountId: type('string'),
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('optional; used in case of modification and represent Alert Id'),
        alertName: type('string').describe('Alert name.'),
        alertMessage: type('string').describe('Alert message which will be sent'),
        alertRepeatable: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
          ),
        'email?': type('string').describe('Email address you want to send email alerts to'),
        'expireTime?': type('string').describe(
          'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
        ),
        'iTWSOrdersOnly?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('allow (0) or disallow (1) alerts to trigger alerts through the mobile app'),
        outsideRth: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
          ),
        'sendMessage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('allow (1) or disallow (0) alerts to trigger email messages'),
        'showPopup?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
        tif: type("'GTC' | 'GTD'").describe('Time in Force duration of alert.'),
        conditions: type(
          type({
            conidex: type('string').describe(
              'Concatenation of conid and exchange. Formatted as "conid@exchange"',
            ),
            logicBind: type("'a' | 'o' | 'n'").describe(
              'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
            ),
            operator: type("'>=' | '<=' | '>' | '<' | '=='").describe(
              'Indicates whether the trigger should be above or below the given value.',
            ),
            'timeZone?': type('string').describe('Only needed for some MTA alert condition.'),
            triggerMethod: type('string').describe('Pass the string representation of zero, "0"'),
            type: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .to('1n | 3n | 4n | 5n | 6n | 7n | 8n | 9n')
              .describe(
                'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
              ),
            value: type('string').describe('Trigger value based on Type.'),
          }),
        )
          .array()
          .describe('Container for all conditions applied for an alert to trigger.'),
      }),
    )
    .output(AlertCreationResponseSchema),
  postV1ApiIserverAccountAccountIdAlertActivate: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{accountId}/alert/activate',
      tags: ['Trading Alerts'],
      summary: 'Activate Or Deactivate An Alert',
      description:
        'Activate or Deactivate existing alerts created for this account. This does not delete alerts, but disables notifications until reactivated.',
      successDescription: 'An object containing details about the activated/deactivated alert.',
    })
    .input(
      type({
        accountId: type('string'),
        alertId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The alert Identifier'),
        alertActive: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('1n | 0n')
          .describe('Set whether or not the alert should be active (1) or inactive (0).'),
      }),
    )
    .output(AlertActivationResponseSchema),
  postV1ApiIserverAccountAccountIdOrderOrderId: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{accountId}/order/{orderId}',
      tags: ['Trading Orders'],
      summary: 'Modify Open Order',
      description: 'Modify an existing, unfilled order.',
      successDescription: 'Status of submission',
    })
    .input(
      type({
        accountId: type('string'),
        orderId: type('string'),
        'acctId?': type('string').describe('Receiving account of the order ticket.'),
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('IB contract ID of the instrument.'),
        'conidex?': type('string').describe(
          'Contract ID and routing destination together in format 123456@EXCHANGE.',
        ),
        'secType?': type('string').describe('IB asset class identifier.'),
        'cOID?': type('string').describe(
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
        ),
        'parentId?': type('string').describe(
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
        ),
        'listingExchange?': type('string').describe('The listing exchange of the instrument.'),
        'isSingleGroup?': type('boolean').describe(
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
        ),
        'outsideRTH?': type('boolean').describe(
          'Instructs IB to permit the order to execute outside of regular trading hours.',
        ),
        'allOrNone?': type('boolean').describe(
          'Instructs IB to execute the order  entirely or not execute at all.',
        ),
        'auxPrice?': type('number').describe(
          'Additional price value used in certain order types, such as stop orders.',
        ),
        'ticker?': type('string').describe('Ticker symbol of the instrument.'),
        'trailingAmt?': type('number').describe('Offset used with Trailing orders.'),
        'trailingType?': type("'amt' | '%'").describe(
          'Specifies the type of trailing used with a Trailing order.',
        ),
        'referrer?': type('string').describe('IB internal identifier for order entry UI element.'),
        'cashQty?': type('number').describe('Quantity of currency used with cash quantity orders.'),
        'useAdaptive?': type('boolean').describe(
          'Instructs IB to apply the Price Management Algo.',
        ),
        'isCcyConv?': type('boolean').describe(
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
        ),
        orderType: type('string').describe('IB order type identifier.'),
        'price?': type('number').describe('Price of the order ticket, where applicable.'),
        side: type("'BUY' | 'SELL'").describe('Side of the order ticket.'),
        tif: type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
          'Time in force of the order ticket.',
        ),
        quantity: type('number').describe(
          'Quantity of the order ticket in units of the instrument.',
        ),
        'strategy?': type('string').describe('The name of an execution algorithm.'),
        'strategyParameters?': type({
          'PLACEHOLDER?': type('string').describe(
            'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
          ),
        }).describe('Parameters governing the selected algorithm, if applicable.'),
        'extOperator?': type('string').describe(
          'ExtOperator is used to identify external operator',
        ),
        'manualIndicator?': type('boolean').describe(
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
        ),
        'taxOptimizerId?': type('string').describe(
          'Identifies set of tax lots selected, for gains and losses management.',
        ),
        'jsonPayload?': type({
          'allocation_profile?': type({
            'alloc_type?': type("'SHARE' | 'CASH'").describe(
              'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
            ),
            'allocations?': type(
              type({
                'account?': type('string').describe('Account to allocate trades to.'),
                'amount?': type('number').describe(
                  'Allocation to the given account based on the alloc_type.',
                ),
              }),
            )
              .array()
              .describe('List of accounts to allocate a trade and the affiliated quantity.'),
          }).describe(
            'The assigned contents for how the order should be allocated amongst subaccount(s).',
          ),
        }),
      }),
    )
    .output(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderSubmitErrorSchema)).or(OrderReplyMessageSchema),
      ).or(AdvancedOrderRejectSchema),
    ),
  deleteV1ApiIserverAccountAccountIdOrderOrderId: oc
    .route({
      method: 'DELETE',
      path: '/v1/api/iserver/account/{accountId}/order/{orderId}',
      tags: ['Trading Orders'],
      summary: 'Cancel An Open Order',
      description: 'Cancel an existing, unfilled order.',
      successDescription: 'Status of submission',
    })
    .input(
      type({
        accountId: type('string'),
        orderId: type('string'),
        'extOperator?': type('string'),
        'manualIndicator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'manualCancelTime?': type('string'),
      }),
    )
    .output(type(OrderCancelSuccessSchema).or(OrderSubmitErrorSchema)),
  postV1ApiIserverAccountAccountIdOrders: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{accountId}/orders',
      tags: ['Trading Orders'],
      summary: 'Submit New Order',
      description: 'Submit a new order(s) ticket, bracket, or OCA group.',
      successDescription:
        'Order submission response (success, error, reply is required or order reject)',
    })
    .input(
      type({
        accountId: type('string'),
        'orders?': type(SingleOrderSubmissionRequestSchema)
          .array()
          .describe(
            'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          ),
      }),
    )
    .output(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
      ).or(AdvancedOrderRejectSchema),
    ),
  postV1ApiIserverAccountAccountIdOrdersWhatif: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{accountId}/orders/whatif',
      tags: ['Trading Orders'],
      summary: 'New Order Preview',
      description:
        'Preview the projected effects of an order ticket or bracket of orders, including cost and changes to margin and account equity.',
      successDescription: 'Order Preview',
    })
    .input(
      type({
        accountId: type('string'),
        'orders?': type(SingleOrderSubmissionRequestSchema)
          .array()
          .describe(
            'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
          ),
      }),
    )
    .output(OrderPreviewSchema),
  postV1ApiIserverAccountModelCodeOrders: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/account/{modelCode}/orders',
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit New Model Portfolio Order',
      description:
        'Create Model Portfolio invest or rebalancing order. Submits one or more order instructions against the Model Portfolio identified by `modelCode` in the URL path. Each order entry follows the standard IBKR order submission contract used by `/iserver/account/{accountId}/orders`, with `acctId` set to the target sub-account and orders routed under the model.\n\nThis endpoint returns either a list of successfully submitted order confirmations or a list of reply objects that require follow-up confirmation via `/iserver/reply/{replyId}` before the orders are transmitted.\n',
      successDescription:
        'Successfully submitted the model portfolio order(s). The response is either a list of order confirmations, or a list of reply objects requiring follow-up confirmation via `/iserver/reply/{replyId}`.\n',
    })
    .input(
      type({
        modelCode: type('string'),
        orders: type(
          type({
            'acctId?': type('string').describe(
              'Sub-account identifier the order applies to under the model.',
            ),
            'conid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Contract identifier for the instrument to trade.'),
            'conidex?': type('string').describe(
              'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
            ),
            'secType?': type('string').describe(
              'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
            ),
            'cOID?': type('string').describe(
              'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
            ),
            'parentId?': type('string').describe(
              '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
            ),
            'orderType?': type(
              "'MKT' | 'LMT' | 'STP' | 'STOP_LIMIT' | 'MIDPRICE' | 'TRAIL' | 'TRAILLMT'",
            ).describe('Order type.'),
            'listingExchange?': type('string').describe(
              'Preferred listing exchange for the instrument.',
            ),
            'isSingleGroup?': type('boolean').describe(
              'True to submit the order set as a single OCA group.',
            ),
            'outsideRTH?': type('boolean').describe(
              'True to allow the order to execute outside regular trading hours.',
            ),
            'price?': type('number').describe(
              'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
            ),
            'auxPrice?': type('number').describe(
              'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
            ),
            'side?': type("'BUY' | 'SELL'").describe('Order side.'),
            'ticker?': type('string').describe('Instrument ticker symbol.'),
            'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
              'Time in force for the order.',
            ),
            'trailingAmt?': type('number').describe(
              'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
            ),
            'trailingType?': type("'amt' | '%'").describe('Trailing amount type.'),
            'referrer?': type('string').describe(
              'Optional referrer identifier used for internal tracking.',
            ),
            'quantity?': type('number').describe(
              'Share quantity to trade. Mutually exclusive with `cashQty`.',
            ),
            'cashQty?': type('number').describe(
              'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
            ),
            'fxQty?': type('number').describe('FX quantity for currency conversion orders.'),
            'useAdaptive?': type('boolean').describe(
              'True to route the order using the IB Adaptive algorithm.',
            ),
            'isCcyConv?': type('boolean').describe(
              'True if the order is a currency conversion order.',
            ),
            'allocationMethod?': type('string').describe(
              "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
            ),
            'strategy?': type('string').describe('Optional algorithmic execution strategy name.'),
            'strategyParameters?': type({}).describe(
              'Parameters passed to the selected algorithmic strategy.',
            ),
          }),
        )
          .array()
          .describe('Collection of order instructions to submit against the model portfolio.'),
      }),
    )
    .output(
      type(
        type({
          'order_id?': type('string').describe(
            'Identifier of the submitted model portfolio order.',
          ),
          'order_status?': type('string').describe(
            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
          ),
          'encrypt_message?': type('string').describe(
            'Internal encrypted acknowledgement of the submission.',
          ),
          'id?': type('string').describe(
            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
          ),
          'message?': type('string[]').describe(
            'Confirmation prompts that must be acknowledged before the order is transmitted.',
          ),
          'isSuspended?': type('boolean').describe(
            'True if the order is suspended pending reply confirmation.',
          ),
        }),
      ).array(),
    ),
  postV1ApiIserverAuthSsodhInit: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/auth/ssodh/init',
      tags: ['Trading Session'],
      summary: 'Initialize Brokerage Session',
      description:
        'After retrieving the access token and subsequent Live Session Token, customers can initialize their brokerage session with the ssodh/init endpoint.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(BrokerageSessionInitRequestSchema)
    .output(BrokerageSessionStatusSchema),
  postV1ApiIserverAuthStatus: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/auth/status',
      tags: ['Trading Session'],
      summary: 'Brokerage Session Status',
      description:
        'Current Authentication status to the Brokerage system. Market Data and Trading is not possible if not authenticated.',
      successDescription: 'Detailed status of the Brokerage session',
    })
    .output(BrokerageSessionStatusSchema),
  postV1ApiIserverContractRules: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/contract/rules',
      tags: ['Trading Contracts'],
      summary: 'Search Contract Rules',
      description: 'Returns trading related rules for a specific contract and side.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        conid: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Contract identifier for the interested contract.'),
        'isBuy?': type('boolean').describe(
          'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
        ),
        'modifyOrder?': type('boolean').describe(
          'Used to find trading rules related to an existing order.',
        ),
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the order identifier used for tracking a given order.'),
      }),
    )
    .output(ContractRulesSchema),
  postV1ApiIserverDynaccount: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/dynaccount',
      tags: ['Trading Accounts'],
      summary: 'Set Active Dynamic Account',
      description: 'Set the active dynamic account.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        acctId: type('string').describe('The account ID that should be set for future requests.'),
      }),
    )
    .output(SetAccountResponseSchema),
  postV1ApiIserverMarketdataUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/marketdata/unsubscribe',
      tags: ['Trading Market Data'],
      summary: 'Close A Backend Data Stream',
      description:
        'Instruct IServer to close its backend stream for the instrument when real-time snapshots are no longer needed.',
      successDescription: 'Acknowledges a successful request',
    })
    .input(
      type({
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
          ),
      }),
    )
    .output(
      type({
        'success?': type('boolean').describe(
          "The sole key 'success' will have boolean value true.",
        ),
      }).describe('Acknowledges a successful request.'),
    ),
  postV1ApiIserverNotification: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/notification',
      tags: ['Trading Orders'],
      summary: 'Dismiss Server Prompt',
      description: 'Respond to a server prompt received via ntf websocket message.',
      successDescription: 'Status of submitted prompt',
    })
    .input(
      type({
        'orderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
          ),
        'reqId?': type('string').describe(
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
        'text?': type('string').describe(
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
        ),
      }),
    )
    .output(type('string').describe('Confirms successful reply to the server prompt.')),
  postV1ApiIserverQuestionsSuppress: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/questions/suppress',
      tags: ['Trading Orders'],
      summary: 'Suppress Order Reply Messages',
      description:
        'Suppress the specified order reply messages for the duration of the brokerage session.',
      successDescription: "Request's status",
    })
    .input(
      type({
        'messageIds?': type(
          type
            .enumerated(
              'o163',
              'o354',
              'o382',
              'o383',
              'o403',
              'o451',
              'o2136',
              'o2137',
              'o2165',
              'o10082',
              'o10138',
              'o10151',
              'o10152',
              'o10153',
              'o10164',
              'o10223',
              'o10288',
              'o10331',
              'o10332',
              'o10333',
              'o10334',
              'o10335',
              'o10336',
              'p6',
              'p12',
            )
            .describe(
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
            ),
        )
          .array()
          .describe('Array of order reply messageId identifier strings to be suppressed.'),
      }),
    )
    .output(
      type({
        'status?': type('string').describe(
          'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
        ),
      }).describe('Confirms successful reply to the server prompt.'),
    ),
  postV1ApiIserverQuestionsSuppressReset: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/questions/suppress/reset',
      tags: ['Trading Orders'],
      summary: 'Reset Order Reply Message Suppression',
      description:
        'Removes suppression of all order reply messages that were previously suppressed in the current brokerage session.',
      successDescription: "Request's status",
    })
    .output(
      type({
        'status?': type('string').describe(
          'Confirms the successful removal of suppression. Always returns "Submitted".',
        ),
      }).describe('Confirms successful removal of suppression.'),
    ),
  postV1ApiIserverReplyReplyId: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/reply/{replyId}',
      tags: ['Trading Orders'],
      summary: 'Confirm Order Reply Message',
      description: 'Confirm an order reply message and continue with submission of order ticket.',
      successDescription: 'Status of reply',
    })
    .input(
      type({
        replyId: type('string'),
        'confirmed?': type('boolean').describe(
          'Value of true answers the question in the affirmative and proceeds with order submission.',
        ),
      }),
    )
    .output(
      type(
        type(
          type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(
            OrderSubmitErrorSchema,
          ),
        ).or(OrderReplyNotFoundSchema),
      ).or(AdvancedOrderRejectSchema),
    ),
  postV1ApiIserverScannerRun: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/scanner/run',
      tags: ['Trading Scanner'],
      summary: 'Run An IServer Market Scanner',
      description:
        'Searches for contracts according to the filters specified in /iserver/scanner/params endpoint.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(IserverScannerRunRequestSchema)
    .output(IserverScannerRunResponseSchema),
  getV1ApiIserverSecdefSearch: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/secdef/search',
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        'symbol?': type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': type("'STK' | 'IND' | 'BOND'"),
        'name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Denotes if the symbol value is the ticker symbol or part of the company's name.",
          ),
        'more?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fund?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('fund search'),
        'fundFamilyConidEx?': type('string'),
        'pattern?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('pattern search'),
        'referrer?': type('string'),
      }),
    )
    .output(SecdefSearchResponseSchema),
  postV1ApiIserverSecdefSearch: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/secdef/search',
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        symbol: type('string').describe(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        'secType?': type("'STK' | 'IND' | 'BOND'").describe(
          'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
        ),
        'name?': type('boolean').describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
        'more?': 'boolean',
        'fund?': type('boolean').describe('fund search'),
        'fundFamilyConidEx?': 'string',
        'pattern?': type('boolean').describe('pattern search'),
        'referrer?': 'string',
      }),
    )
    .output(SecdefSearchResponseSchema),
  getV1ApiIserverWatchlist: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/watchlist',
      tags: ['Trading Watchlists'],
      summary: 'Return A Single Saved Watchlist',
      description: "Retrieve details of a single watchlist stored in the username's settings.",
      successDescription: 'Successful deletion of specified watchlist.',
    })
    .input(type({ id: type('string') }))
    .output(SingleWatchlistSchema),
  postV1ApiIserverWatchlist: oc
    .route({
      method: 'POST',
      path: '/v1/api/iserver/watchlist',
      tags: ['Trading Watchlists'],
      summary: 'Create A Watchlist',
      description: 'Create a named watchlist by submitting a set of conids.',
      successDescription: 'Watchlist creation successful.',
    })
    .input(
      type({
        id: type('string').describe(
          'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
        ),
        name: type('string').describe(
          'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
        ),
        rows: type(type({ 'C?': type('string').describe('Conid as string.') }))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('The submitted watchlist ID.'),
        'hash?': type('string').describe("IB's internal hash of the submitted watchlist."),
        'name?': type('string').describe('The submitted human-readable watchlist name.'),
        'readOnly?': type('boolean').describe(
          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
        ),
        'instruments?': type('unknown[]')
          .and(type('unknown[] <= 0'))
          .describe(
            'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
          ),
      }),
    ),
  deleteV1ApiIserverWatchlist: oc
    .route({
      method: 'DELETE',
      path: '/v1/api/iserver/watchlist',
      tags: ['Trading Watchlists'],
      summary: 'Delete A Saved Watchlist',
      description: "Delete a specified watchlist from the username's settings.",
      successDescription: 'Successful deletion of specified watchlist.',
    })
    .input(type({ id: type('string') }))
    .output(WatchlistDeleteSuccessSchema),
  postV1ApiLogout: oc
    .route({
      method: 'POST',
      path: '/v1/api/logout',
      tags: ['Trading Session'],
      summary: 'Terminate Web API Session',
      description:
        'Logs the user out of the gateway session. Any further activity requires re-authentication. Discard client-side cookies upon logout.\n',
      successDescription: 'An array of objects detailing contract information.',
    })
    .output(
      type({
        'status?': type('boolean').describe(
          'Confirms that the logout action was performed successfully.',
        ),
      }),
    ),
  postV1ApiOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/v1/api/oauth/access_token',
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate An Access Token',
      description:
        'Request an access token for the IB username that has granted authorization to the consumer.',
      successDescription: 'Success response with permanent OAuth access token',
    })
    .output(
      type({
        'is_true?': type('boolean').describe(
          'Indicates whether the authorizing username is paper or not.',
        ),
        'oauth_token?': type('string').describe(
          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
        ),
        'oauth_token_secret?': type('string').describe(
          'OAuth token secret value. Base64-encoded string.',
        ),
      }),
    ),
  postV1ApiOauthLiveSessionToken: oc
    .route({
      method: 'POST',
      path: '/v1/api/oauth/live_session_token',
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate A Live Session Token',
      description: 'Generate a Live Session Token shared secret and gain access to Web API.',
      successDescription: 'Success response with Diffie-Hellman challenge and Signature value',
    })
    .output(
      type({
        'diffie_hellman_challenge?': type('string').describe(
          'Diffie-Hellman challenge value used to compute live session token locally by client.',
        ),
        'live_session_token_signature?': type('string').describe(
          'Signature value used to validate successful client-side computation of live session token.',
        ),
        'live_session_token_expiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
          ),
      }),
    ),
  postV1ApiOauthRequestToken: oc
    .route({
      method: 'POST',
      path: '/v1/api/oauth/request_token',
      tags: ['Trading OAuth 1.0a'],
      summary: 'Obtain A Request Token',
      description:
        'Request a temporary token as a third party to begin the OAuth 1.0a authorization workflow.',
      successDescription: 'Success response with temporary OAuth access token',
    })
    .output(
      type({
        'oauth_token?': type('string').describe(
          'Temporary OAuth access token. 20 character hex value.',
        ),
      }),
    ),
  postV1ApiPaAllocation: oc
    .route({
      method: 'POST',
      path: '/v1/api/pa/allocation',
      tags: ['Trading Portfolio Analyst'],
      summary: 'Portfolio Allocation',
      description:
        'Returns consolidated portfolio allocation by Financial Instrument, Asset Class, Sector, Region, or Country for a given set of accounts. Result is aggregated for the included accounts. Current day data is supported only if all included accounts have the same base currency as specified in the currency parameter.\n',
      successDescription: 'Returns the allocation breakdown for the specified accounts.',
    })
    .input(
      type({
        acctIds: type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        type: type(
          "'FINANCIAL_INSTRUMENT' | 'ASSET_CLASS' | 'SECTOR' | 'REGION' | 'COUNTRY' | 'ALL'",
        ).describe(
          'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
        ),
        'currency?': type('string').describe(
          'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
        ),
        'date?': type('string').describe(
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
        ),
        'model?': type('string').describe(
          'Optional. Model portfolio name to use for the allocation calculation.',
        ),
      }),
    )
    .output(AllocationResponseSchema),
  postV1ApiPaAllperiods: oc
    .route({
      method: 'POST',
      path: '/v1/api/pa/allperiods',
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance (All Time Periods)',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        'param?': type('string').describe(
          'only one account. If defined, accounts passed in request body ignored',
        ),
        'acctIds?': type('string[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
      }),
    )
    .output(DetailedContractInformationSchema),
  postV1ApiPaPerformance: oc
    .route({
      method: 'POST',
      path: '/v1/api/pa/performance',
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        'acctIds?': type('unknown[]').describe(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
        'period?': type("'1D' | '7D' | 'MTD' | '1M' | '3M' | '6M' | '12M' | 'YTD'").describe(
          'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
        ),
      }),
    )
    .output(PerformanceResponseSchema),
  postV1ApiPaTransactions: oc
    .route({
      method: 'POST',
      path: '/v1/api/pa/transactions',
      tags: ['Trading Portfolio Analyst'],
      summary: 'Transaction History',
      description:
        'Transaction history for a given number of conids and accounts. Types of transactions include dividend payments, buy and sell transactions, transfers.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        'acctIds?': type(
          type('string').describe('Include each account ID as a string to receive data for.'),
        ).array(),
        'conids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
            ),
        ).array(),
        'currency?': type('string').describe('Define the currency to display price amounts with.'),
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specify the number of days to receive transaction data for.'),
      }),
    )
    .output(TransactionsResponseSchema),
  postV1ApiPortfolioAccountIdPositionsInvalidate: oc
    .route({
      method: 'POST',
      path: '/v1/api/portfolio/{accountId}/positions/invalidate',
      tags: ['Trading Portfolio'],
      summary: 'Refresh Position Cache',
      description:
        'Instructs IB to discard cached portfolio positions for a given account, so that the next request for positions delivers freshly obtained data.',
      successDescription: 'status of invalidation',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Account ID whose cached portfolio positions will be discarded.',
        ),
      }),
    )
    .output(
      type({
        'message?': type('string').describe(
          'Indicates success or failure of request to discard cached positions.',
        ),
      }),
    ),
  postV1ApiTickle: oc
    .route({
      method: 'POST',
      path: '/v1/api/tickle',
      tags: ['Trading Session'],
      summary: 'Brokerage Keep-Alive Ping',
      description:
        'If the gateway has not received any requests for several minutes an open session will automatically timeout. The tickle endpoint pings the server to prevent the session from ending. It is expected to call this endpoint approximately every 60 seconds to maintain the connection to the brokerage session.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .output(TickleResponseSchema),
  getGwApiV1AccountsAccountIdStatus: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/{accountId}/status',
      tags: ['Account Management Accounts'],
      summary: 'Get Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Query status of account by accountId.',
    })
    .input(type({ accountId: type('string') }))
    .output(AccountStatusResponseSchema),
  patchGwApiV1AccountsAccountIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/gw/api/v1/accounts/{accountId}/status',
      tags: ['Account Management Accounts'],
      summary: 'Update Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'Query status of account by accountId.',
    })
    .input(type({ accountId: type('string') }))
    .output(AccountStatusResponseSchema),
  getGwApiV1RequestsRequestIdStatus: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/requests/{requestId}/status',
      tags: ['Account Management Utilities'],
      summary: 'Get Status Of A Request',
      description:
        'Returns status for account management request<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns status for account management request',
    })
    .input(
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type("'response' | 'update'"),
      }),
    )
    .output(type(AmRequestStatusResponseSchema).or(StatusResponseSchema)),
  patchGwApiV1RequestsRequestIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/gw/api/v1/requests/{requestId}/status',
      tags: ['Account Management Utilities'],
      summary: 'Update Status Of An Am Request',
      description:
        'This api will be used to update the status of am request<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      successDescription: 'This api will be used to update the status of am request',
    })
    .input(
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AmRequestStatusResponseSchema),
  getGwApiV1AccountsLoginMessages: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/login-messages',
      tags: ['Account Management Accounts'],
      summary: 'Get Login Messages',
      description:
        'Query all accounts associated with ‘Client ID’ that have incomplete login message<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription:
        'Query all accounts associated with ‘Client ID’ that have incomplete login message',
    })
    .input(type({ loginMessageRequest: LoginMessageRequestSchema }))
    .output(LoginMessageResponseSchema),
  getGwApiV1AccountsStatus: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/status',
      tags: ['Account Management Accounts'],
      summary: 'Get Account Status: Bulk Request',
      description:
        "Query status of all accounts associated with ‘Client ID'<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      successDescription: "Query status of all accounts associated with ‘Client ID'",
    })
    .input(type({ accountStatusRequest: AccountStatusRequestSchema }))
    .output(AccountStatusBulkResponseSchema),
  getGwApiV1AccountsAccountIdDetails: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/{accountId}/details',
      tags: ['Account Management Accounts'],
      summary: 'Get Account Information',
      description: '<br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription:
        'View information associated with account including contact data, financial information and trading configuration.',
    })
    .input(type({ accountId: type('string') }))
    .output(AccountDetailsResponseSchema),
  getGwApiV1AccountsAccountIdKyc: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/{accountId}/kyc',
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Au10Tix URL',
      description:
        'Generate URL address to complete real-time KYC verification using Au10Tix<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription:
        'Generate URL address to complete real-time KYC verification using Au10Tix',
    })
    .input(type({ accountId: type('string') }))
    .output(Au10TixDetailResponseSchema),
  getGwApiV1AccountsAccountIdLoginMessages: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/accounts/{accountId}/login-messages',
      tags: ['Account Management Accounts'],
      summary: 'Get Login Message By Account',
      description:
        'Query login messages assigned by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Query login messages assigned by accountId',
    })
    .input(type({ accountId: type('string'), 'type?': type('string') }))
    .output(LoginMessageResponseSchema),
  getGwApiV1ClientInstructionsClientInstructionId: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/client-instructions/{clientInstructionId}',
      tags: ['Account Management Banking'],
      summary: 'Get Status For ClientInstructionId',
      description:
        'Retrieve status of request by clientInstructionId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns the status of an instruction.',
    })
    .input(
      type({
        'client-id': type('string'),
        clientInstructionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    ),
  getGwApiV1EchoHttps: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/echo/https',
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With HTTPS Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns a JSON object containing the request parameters.',
    })
    .output(EchoResponseSchema),
  getGwApiV1EnumerationsComplexAssetTransfer: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/enumerations/complex-asset-transfer',
      tags: ['Account Management Utilities'],
      summary: 'Get A List Of Participating Brokers For The Given Asset Type',
      description:
        'Get list of brokers supported for given asset transfer type<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns list of brokers supported for given asset type',
    })
    .input(type({ 'client-id': type('string'), instructionType: type('string') }))
    .output(GetBrokerListResponseSchema),
  getGwApiV1EnumerationsEnumerationType: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/enumerations/{enumerationType}',
      tags: ['Account Management Utilities'],
      summary: 'Get Enumerations',
      description:
        'Used to query list of enumerations for attributes included within extPositionsTransfers, occupation, employerBusiness, financialInformation, affiliationDetails, tradingPermissions, etc.<br><br>**Scope**: `accounts.read` OR `enumerations.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Get enumerations',
    })
    .input(
      type({
        enumeration: EnumerationTypeSchema,
        'currency?': type('string'),
        'ibEntity?': type('string'),
        'mdStatusNonPro?': type('string'),
        'form-number?': type('string'),
        'language?': type(
          "'en' | 'ar' | 'de' | 'es' | 'fr' | 'he' | 'hu' | 'it' | 'ja' | 'nl' | 'pt' | 'ru' | 'zh_CN' | 'zh_TW'",
        ),
        'accountId?': type('string'),
        'userName?': type('string'),
        'type?': type('string'),
        'citizenship?': type('unknown').pipe(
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
    .output(EnumerationResponseSchema),
  getGwApiV1Forms: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/forms',
      tags: ['Account Management Utilities'],
      summary: 'Get Forms',
      description:
        'Get forms<br><br>**Scope**: `accounts.read` OR `forms.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Get forms',
    })
    .input(
      type({
        'formNo?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).array(),
          ),
        ),
        'getDocs?': type('string'),
        'fromDate?': type('string'),
        'toDate?': type('string'),
        'language?': type('string'),
        'projection?': type("'PAYLOAD' | 'DOCS' | 'NONE'"),
      }),
    )
    .output(FormFileResponseSchema),
  getGwApiV1FormsRequiredForms: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/forms/required-forms',
      tags: ['Account Management Utilities'],
      summary: 'Get Required Forms',
      description:
        'Get required forms<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Get required forms',
    })
    .input(type({ requiredFormsRequest: RequiredFormsRequestSchema }))
    .output(RequiredFormsResponseSchema),
  getGwApiV1InstructionSetsInstructionSetId: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/instruction-sets/{instructionSetId}',
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionSetId',
      description:
        'Retrieve status of all requests associated with instructionSetId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns the status multiple instructions.',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionSetId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BulkMultiStatusResponseSchema),
  getGwApiV1InstructionsInstructionId: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/instructions/{instructionId}',
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionId',
      description:
        'Retrieve status of request by instructionId<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns the status of an instruction.',
    })
    .input(
      type({
        'client-id': type('string'),
        instructionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    ),
  getGwApiV1ParticipatingBanks: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/participating-banks',
      tags: ['Account Management Utilities'],
      summary: 'Get Participating Banks',
      description:
        'Get list of banks which support banking connection with Interactive Brokers.<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns the list of participating banks.',
    })
    .input(type({ 'client-id': type('string'), type: type('string') }))
    .output(GetParticipatingListResponseSchema),
  getGwApiV1Requests: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/requests',
      tags: ['Account Management Utilities'],
      summary: "Get Requests' Details By Timeframe",
      description:
        "Fetch Requests' Details By Timeframe<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      successDescription: "Fetch Requests' Details By Timeframe",
    })
    .input(type({ requestDetails: RequestDetailsRequestSchema }))
    .output(RequestDetailsResponseSchema),
  getGwApiV1RestrictionsAccount: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/account',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For An Account',
      description:
        "Returns all restriction IDs for the given account. The account must be the caller's master account or a direct sub-account. Returns 403 for both unauthorized and non-existent accounts to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      successDescription: 'Restriction IDs for the account.',
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(AccountRestrictionsResponseSchema),
  getGwApiV1RestrictionsIds: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/ids',
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get Restriction IDs Created By The Caller's Master Account",
      description:
        "Returns all restriction IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Restrictions page. Each entry includes a `byOperator` flag distinguishing IB(operator)-created restrictions from Client-created ones.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      successDescription: "Restrictions created by the caller's master account.",
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(MasterRestrictionsResponseSchema),
  getGwApiV1RestrictionsList: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/list',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get List Details',
      description:
        'Returns list metadata and instrument entries. The list must be owned by the caller. Returns 403 for both unauthorized and non-existent lists to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'List metadata and entries.',
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        listId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(ListDetailsResponseSchema),
  getGwApiV1RestrictionsListsIds: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/lists/ids',
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get List IDs Created By The Caller's Master Account",
      description:
        "Returns all list IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Lists page.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      successDescription: "List IDs created by the caller's master account.",
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(MasterListIdsResponseSchema),
  getGwApiV1RestrictionsRestriction: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/restriction',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Details',
      description:
        'Returns full details of a restriction including rules. The restriction must be owned by the caller. Returns 403 for both unauthorized and non-existent restrictions to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Full restriction details.',
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(RestrictionDetailsResponseSchema),
  getGwApiV1RestrictionsRestrictionScope: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/restriction-scope',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Scope',
      description:
        "Returns a restriction's scope (`Active For Family`, `Active Except`, `Active For Some`, or `Inactive`) and the account IDs relevant to that scope. `accountIds` is omitted for `Active For Family` and `Inactive` (implicit: all/no accounts). For `Active For Some`, `accountIds` is capped at a configurable limit (default 10000) with a `truncated` flag indicating whether more accounts exist beyond the cap. For `Active Except`, `accountIds` (the excluded accounts) is always returned in full, uncapped. The restriction must be owned by the caller's master account. Employee-track (`isEmpTrack=T`) callers are not supported.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      successDescription: 'Restriction scope and relevant account IDs.',
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(RestrictionScopeResponseSchema),
  getGwApiV1RestrictionsUser: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/restrictions/user',
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For A User',
      description:
        'Returns all restriction IDs for the given username. The username must be the master user, a sub-user, or a user with trading access under the master account. Returns 403 for both unauthorized and non-existent users to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Restriction IDs for the user.',
    })
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        userName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': type('string'),
      }),
    )
    .output(UserRestrictionsResponseSchema),
  getGwApiV1StatementsAvailable: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/statements/available',
      tags: ['Account Management Reports'],
      summary: 'Fetch Available Daily, Monthly, And Annual Report Dates For An Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns a JSON object containing the available report dates.',
    })
    .input(type({ accountId: type('string') }))
    .output(GetAvailableStmtDatesResponseSchema),
  getGwApiV1TaxDocumentsAvailable: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-documents/available',
      tags: ['Account Management Reports'],
      summary:
        'Fetch List Of Available Tax Reports/forms/documents For A Specified Account And Tax Year',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns a JSON object containing the available report dates.',
    })
    .input(type({ accountId: type('string'), year: type('string') }))
    .output(GetAvailableTaxFormsResponseSchema),
  getGwApiV1TaxVouchersActiveCountries: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-vouchers/active-countries',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Active Country List',
      description:
        'Returns the list of active countries eligible for tax voucher requests, including applicable fees and currencies<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Country list returned successfully',
    })
    .output(type(CountrySchema).array()),
  getGwApiV1TaxVouchersDividends: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-vouchers/dividends',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Fetch Dividend Details',
      description:
        'Retrieves dividend details for the given customer account, year, and country.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'List of dividends returned successfully',
    })
    .input(type({ custAcctId: type('string'), year: type('string'), countryCode: type('string') }))
    .output(type(DividendDTOSchema).array()),
  getGwApiV1TaxVouchersYears: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-vouchers/years',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Available Years',
      description:
        'Returns the list of tax years available for tax voucher requests<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Available years returned successfully',
    })
    .output(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    ),
  getGwApiV1TaxVouchersRequestIdDownload: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-vouchers/{requestId}/download',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Download Tax Voucher File',
      description:
        'Downloads the tax voucher PDF file for the given tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'File downloaded successfully',
    })
    .input(type({ requestPublicId: type('string') })),
  getGwApiV1TaxVouchersRequestIdState: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/tax-vouchers/{requestId}/state',
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Tax Voucher Request State',
      description:
        'Returns the current state of a tax voucher request by tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Tax voucher state returned successfully',
    })
    .input(type({ requestPublicId: type('string') }))
    .output(TaxVoucherDTOSchema),
  getGwApiV1TradeConfirmationsAvailable: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/trade-confirmations/available',
      tags: ['Account Management Reports'],
      summary: 'Fetch List Of Available Trade Confirmation Dates, For A Specific Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Returns a JSON object containing the available user-traded dates.',
    })
    .input(type({ accountId: type('string') }))
    .output(GetAvailableTradeConfirmationDatesResponseSchema),
  getGwApiV1ValidationsUsernamesUsername: oc
    .route({
      method: 'GET',
      path: '/gw/api/v1/validations/usernames/{username}',
      tags: ['Account Management Utilities'],
      summary: 'Verify User Availability',
      description:
        'Verify whether user is valid and available<br><br>**Scope**: `accounts.read` OR `validations.read`<br>**Security Policy**: `HTTPS`',
      successDescription: 'Verify whether user is valid and available',
    })
    .input(type({ username: type('string') }))
    .output(UserNameAvailableResponseSchema),
  getV1ApiAceswsAccountIdSignaturesAndOwners: oc
    .route({
      method: 'GET',
      path: '/v1/api/acesws/{accountId}/signatures-and-owners',
      tags: ['Trading Accounts'],
      summary: 'List Account Signatures And Owners',
      description:
        'Receive a list of all applicant names on the account and for which account and entity is represented.',
      successDescription:
        'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
    })
    .input(
      type({
        accountId: type('string').describe('The account identifier to receive information for'),
      }),
    )
    .output(SignatureAndOwnersSchema),
  getV1ApiContractTradingSchedule: oc
    .route({
      method: 'GET',
      path: '/v1/api/contract/trading-schedule',
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule (NEW)',
      description:
        'Returns the trading schedule for the 6 total days surrounding the current trading day. Non-Trading days, such as holidays, will not be returned.',
      successDescription:
        'Returns the liquid and extended trading hours of the coming and prior trading days.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
        'exchange?': type('string').describe(
          'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
        ),
      }),
    )
    .output(ScheduleResponseSchema),
  getV1ApiForecastCategoryTree: oc
    .route({
      method: 'GET',
      path: '/v1/api/forecast/category/tree',
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Categories',
      description: 'Returns the category names, parent ids, and markets for Event Contracts.',
      successDescription:
        'Returns a list of category identifiers and name to be used for more granular contract discovery.',
    })
    .output(CategoryTreeResponseSchema),
  getV1ApiForecastContractDetails: oc
    .route({
      method: 'GET',
      path: '/v1/api/forecast/contract/details',
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Details',
      description: 'Provides instrument details for the specific forecast contract.',
      successDescription:
        'Returns the expanded list of the event contract containing both Yes and No side identifier information.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the information for.',
        ),
      }),
    )
    .output(ForecastDetailsResponseSchema),
  getV1ApiForecastContractMarket: oc
    .route({
      method: 'GET',
      path: '/v1/api/forecast/contract/market',
      tags: ['Trading Event Contracts'],
      summary: 'Provides All Contracts For Given Underlying Market.',
      description:
        'Returns all high level contract details affiliated with the underlying market conid provided.',
      successDescription:
        'Returns the liquid and extended trading hours of the coming and prior trading days.',
    })
    .input(
      type({
        underlyingConid: type('string').describe('Underlying event index contract identifier.'),
        'exchange?': type('string').describe('Exchange to filter contract by.'),
      }),
    )
    .output(ForecastMarketResponseSchema),
  getV1ApiForecastContractRules: oc
    .route({
      method: 'GET',
      path: '/v1/api/forecast/contract/rules',
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Rules',
      description: 'Provides trading rules for specific event contracts.',
      successDescription: 'Returns the corresponding contracts rules.',
    })
    .input(
      type({
        conid: type('string').describe('Provide the contract identifier to retrieve rules for.'),
      }),
    )
    .output(ForecastRulesResponseSchema),
  getV1ApiForecastContractSchedules: oc
    .route({
      method: 'GET',
      path: '/v1/api/forecast/contract/schedules',
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Schedules',
      description: 'Provides forecast trading schedules.',
      successDescription:
        'Returns the liquid and extended trading hours of the coming and prior trading days.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Provide the contract identifier to retrieve the trading schedule for.',
        ),
      }),
    )
    .output(ForecastSchedulesResponseSchema),
  getV1ApiFyiDeliveryoptions: oc
    .route({
      method: 'GET',
      path: '/v1/api/fyi/deliveryoptions',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Delivery Options',
      description: 'Options for sending fyis to email and other devices.',
      successDescription: 'Successfully retrieve preset details',
    })
    .output(DeliveryOptionsSchema),
  getV1ApiFyiDisclaimerTypecode: oc
    .route({
      method: 'GET',
      path: '/v1/api/fyi/disclaimer/{typecode}',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Disclaimers By FYI Type',
      description: 'Receive additional disclaimers based on the specified typecode.',
      successDescription: 'Successfully disclaimer details',
    })
    .input(type({ typecode: TypecodesSchema }))
    .output(DisclaimerInfoSchema),
  putV1ApiFyiDisclaimerTypecode: oc
    .route({
      method: 'PUT',
      path: '/v1/api/fyi/disclaimer/{typecode}',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark FYI Disclaimer Read',
      description: 'Mark a specific disclaimer message as read.',
      successDescription: 'Successfully marked as read',
    })
    .input(type({ typecode: TypecodesSchema }))
    .output(FyiVTSchema),
  getV1ApiFyiNotifications: oc
    .route({
      method: 'GET',
      path: '/v1/api/fyi/notifications',
      tags: ['Trading FYIs and Notifications'],
      summary: 'List All Notifications',
      description: 'Get a list of available notifications.',
      successDescription: 'Successfully enabled or disabled your email notifications.',
    })
    .input(
      type({
        max: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
          ),
        'include?': type('unknown').describe(
          'Include only the specified typecode notifications in the request.',
        ),
        'exclude?': type('unknown').describe(
          'Include all subscribed notifications except the typecodes passed here.',
        ),
        'id?': type('unknown').describe(
          'if more required, notifcationId of last notification should be used to define next batch border',
        ),
      }),
    )
    .output(NotificationsSchema),
  getV1ApiFyiSettings: oc
    .route({
      method: 'GET',
      path: '/v1/api/fyi/settings',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Notification Settings',
      description: 'Return the current choices of subscriptions for notifications.',
      successDescription: 'Indicates data is being returned successfully.',
    })
    .output(FyiSettingsSchema),
  getV1ApiFyiUnreadnumber: oc
    .route({
      method: 'GET',
      path: '/v1/api/fyi/unreadnumber',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Number Of Unread Notifications',
      description: 'Returns the total number of unread notifications',
      successDescription: 'Indicates data is being returned successfully.',
    })
    .output(
      type({
        'BN?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Returns the number of unread notifications.'),
      }),
    ),
  getV1ApiIserverAccountAlertAlertId: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/alert/{alertId}',
      tags: ['Trading Alerts'],
      summary: 'Details Of A Specific Alert',
      description: 'Request details of a specific alert by providing the assigned alertId Id.',
      successDescription: 'An object containing all unique details of the specified alert.',
    })
    .input(
      type({
        alertId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('alert identifier, internally referenced as order id'),
        type: type("'Q'").describe('queryType'),
      }),
    )
    .output(AlertDetailsSchema),
  getV1ApiIserverAccountAllocationAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/allocation/accounts',
      tags: ['Trading FA Allocation Management'],
      summary: 'List Allocatable Subaccounts',
      description:
        'Retrieves a list of all sub-accounts and returns their net liquidity and available equity for advisors to make decisions on what accounts should be allocated and how. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      successDescription: 'Indicates data is being returned successfully.',
    })
    .output(SubAccountsSchema),
  getV1ApiIserverAccountAllocationModels: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/allocation/models',
      tags: ['Trading FA Model Portfolios'],
      summary: 'List Allocation Models',
      description:
        "Retrieve the list of allocation model portfolios available under the authenticated Financial Advisor account. Each response entry is keyed by the model name and its value is a delimited string containing the master account identifier, model name, and internal model designator/flag tokens separated by the `\\x1d` (ASCII group separator) character.\n\n**IMPORTANT:** Ensure this endpoint is queried **first**, prior to accessing any other Model Portfolio resources in the Web API. The model list returned here primes the session's model context and is required before subsequent Model Portfolio endpoints (model summary, positions, invest/divest, rebalance, order submission, etc.) will return correct results.\n",
      successDescription: 'Successfully retrieve the list of allocation models.',
    })
    .output(
      type({
        '[string]': type('string').describe(
          'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
        ),
      }).describe(
        'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
      ),
    ),
  getV1ApiIserverAccountMta: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/mta',
      tags: ['Trading Alerts'],
      summary: 'Details Of A Mobile Trading Alert',
      description:
        "Retrieve information about your MTA alert. Each login user only has one mobile trading assistant (MTA) alert with it's own unique tool id that cannot be changed. MTA alerts can not be created or deleted, only modified. When modified a new order Id is generated.\n",
      successDescription: 'The alert description for the unique MTA alert on the account.',
    })
    .output(AlertDetailsSchema),
  getV1ApiIserverAccountOrderStatusOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/order/status/{orderId}',
      tags: ['Trading Orders'],
      summary: 'Status Of A Single Order',
      description:
        'Retrieve the status of a single order. Only displays orders from the current brokerage session. If orders executed on a previous day or session, queries will 503 error.\n',
      successDescription: 'order status',
    })
    .input(
      type({
        orderId: type('string').describe('The IB-assigned order ID of the desired order ticket.'),
      }),
    )
    .output(OrderStatusSchema),
  getV1ApiIserverAccountOrders: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/orders',
      tags: ['Trading Orders'],
      summary: 'List Open Orders',
      description:
        'Returns open orders and filled or cancelled orders submitted during the current brokerage session.',
      successDescription: 'Orders for a specific account',
    })
    .input(
      type({
        'filters?': type(
          "'inactive' | 'pending_submit' | 'pre_submitted' | 'submitted' | 'filled' | 'pending_cancel' | 'cancelled' | 'warn_state' | 'sort_by_time'",
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LiveOrdersResponseSchema),
  getV1ApiIserverAccountPnlPartitioned: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/pnl/partitioned',
      tags: ['Trading Accounts'],
      summary: 'Account Profit And Loss',
      description:
        'Returns updated profit and loss values for the selected account. Initial request will return an empty array in the upnl object.\n',
      successDescription:
        'Refers to "updated PnL". Holds a json object of key-value paired pnl details.',
    })
    .output(PnlPartitionedResponseSchema),
  getV1ApiIserverAccountSearchSearchPattern: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/search/{searchPattern}',
      tags: ['Trading Accounts'],
      summary: 'Search Dynamic Accounts',
      description:
        'Returns a list of accounts matching a query pattern set in the request. Broker accounts configured with the DYNACCT property will not receive account information at login. Instead, they must dynamically query then set their account number. Customers without the DYNACCT property will receive a 503 error.\n',
      successDescription: 'Returns all accounts that match the searchPattern string.',
    })
    .input(
      type({
        searchPattern: type('string').describe(
          'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
        ),
      }),
    )
    .output(DynAccountSearchResponseSchema),
  getV1ApiIserverAccountTrades: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/trades',
      tags: ['Trading Orders'],
      summary: 'Trade History',
      description: 'Retrieve a list of trades, up to a maximum of 7 days prior.',
      successDescription: 'trades',
    })
    .input(
      type({
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TradesResponseSchema),
  getV1ApiIserverAccountAccountIdAlerts: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/alerts',
      tags: ['Trading Alerts'],
      summary: 'List All Alerts',
      description: 'Retrieve a list of all alerts attached to the provided account.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Identifier for the unique account to retrieve information from.',
        ),
      }),
    )
    .output(AlertsSchema),
  getV1ApiIserverAccountAccountIdSummary: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/summary',
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Values',
      description: 'Provides a general overview of the account details such as balance values.',
      successDescription:
        'Provides a general overview of the account details such as balance values.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(AccountSummaryResponseSchema),
  getV1ApiIserverAccountAccountIdSummaryAvailableFunds: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/summary/available_funds',
      tags: ['Trading Accounts'],
      summary: 'Summary Of Available Funds',
      description:
        'Provides a summary specific for avilable funds giving more depth than the standard /summary endpoint.',
      successDescription: 'Indicates a successful return of available funds.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(AvailableFundsResponseSchema),
  getV1ApiIserverAccountAccountIdSummaryBalances: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/summary/balances',
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Balances',
      description:
        "Returns a summary of an account's equity and cash balances, in total and by account segment.",
      successDescription: 'Indicates a successful return of available funds.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryOfAccountBalancesResponseSchema),
  getV1ApiIserverAccountAccountIdSummaryMargins: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/summary/margins',
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Margin Usage',
      description: "Returns a summary of an account's margin, in total and by account segment.",
      successDescription: 'Indicates a success request to receive margin balance values.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryOfAccountMarginResponseSchema),
  getV1ApiIserverAccountAccountIdSummaryMarketValue: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/account/{accountId}/summary/market_value',
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Market Value',
      description: "Returns a summary of an account's market value, by currency and asset class.",
      successDescription: 'Indicates a successful market value request.',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Pass the account identifier to receive information for.',
        ),
      }),
    )
    .output(SummaryMarketValueResponseSchema),
  getV1ApiIserverAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/accounts',
      tags: ['Trading Accounts'],
      summary: 'List All Tradable Accounts',
      description:
        'Returns a list of accounts the user has trading access to, their respective aliases and the currently selected account. Note this endpoint must be called before modifying an order or querying open orders.',
      successDescription:
        'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
    })
    .output(UserAccountsResponseSchema),
  getV1ApiIserverContractConidAlgos: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/contract/{conid}/algos',
      tags: ['Trading Contracts'],
      summary: 'Search Algos For An Instrument',
      description:
        'Returns supported IB Algos for an instrument. A pre-flight request must be submitted before retrieving information.',
      successDescription: 'Returns a list of available algos and a description of their behavior.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
        'algos?': type("'Adaptive' | 'Vwap'").describe(
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
        ),
        'addDescription?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('0n | 1n')
          .describe(
            'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
          ),
        'addParams?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('0n | 1n')
          .describe('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
      }),
    )
    .output(AlgosResponseSchema),
  getV1ApiIserverContractConidInfo: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/contract/{conid}/info',
      tags: ['Trading Contracts'],
      summary: 'General Instrument Information',
      description: 'Requests full contract details for the given conid.',
      successDescription: 'Returns detailed information for the passed contract.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    )
    .output(ContractInfoSchema),
  getV1ApiIserverContractConidInfoAndRules: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/contract/{conid}/info-and-rules',
      tags: ['Trading Contracts'],
      summary: 'Instrument Info And Market Rules',
      description:
        'Requests full contract details and trading rules for the given conid. A follow-up request will provide additional trading rules.\n',
      successDescription: 'Returns all contract information and trading rules for the contract.',
    })
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier for the requested contract of interest.',
        ),
      }),
    )
    .output(type(ContractInfoSchema).and(type({ 'rules?': ContractRulesSchema }))),
  getV1ApiIserverCurrencyPairs: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/currency/pairs',
      tags: ['Trading Contracts'],
      summary: 'Available Currency Pairs',
      description: 'Obtains available currency pairs corresponding to the given target currency.',
      successDescription:
        'Returns a list of valid forex pairs for the given currency. The currency can apply as both the target or base currency.',
    })
    .input(
      type({
        currency: type('string').describe(
          'Specify the target currency you would like to receive official pairs of.',
        ),
      }),
    )
    .output(CurrencyPairsSchema),
  getV1ApiIserverExchangerate: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/exchangerate',
      tags: ['Trading Contracts'],
      summary: 'Currency Exchange Rate',
      description: 'Obtains the exchange rates of the currency pair.',
      successDescription:
        'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
    })
    .input(
      type({
        target: type('string').describe('Specify the quote currency to request data for.'),
        source: type('string').describe('Specify the base currency to request data for.'),
      }),
    )
    .output(
      type({
        'rate?': type('number').describe('Returns the exchange rate for the currency pair.'),
      }),
    ),
  getV1ApiIserverMarketdataHistory: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/marketdata/history',
      tags: ['Trading Market Data'],
      summary: 'Historical OHLC Bar Data',
      description: 'Request historical data for an instrument in the form of OHLC bars.',
      successDescription: 'Historical data query successfully returned data.',
    })
    .input(
      type({
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        period: type('string'),
        bar: type('string'),
        'exchange?': type('string'),
        'outsideRth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTime?': UtcDateTimeSchema,
        'direction?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('-1n | 1n'),
        'source?': type('string'),
      }),
    )
    .output(
      type(type(IserverHistoryBidAskResponseSchema).or(IserverHistoryLastResponseSchema)).or(
        IserverHistoryMidpointResponseSchema,
      ),
    ),
  getV1ApiIserverMarketdataSnapshot: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/marketdata/snapshot',
      tags: ['Trading Market Data'],
      summary: 'Live Market Data Snapshot',
      description:
        'Get Market Data for the given conid(s). A pre-flight request must be made prior to ever receiving data. For some fields, it may take more than a few moments to receive information. See response fields for a list of available fields that can be request via fields argument. The endpoint /iserver/accounts must be called prior to /iserver/marketdata/snapshot. For derivative contracts the endpoint /iserver/secdef/search must be called first.\n',
      successDescription: 'Successfully requested market data',
    })
    .input(
      type({
        conids: type('string').describe(
          'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
        ),
        'fields?': MdFieldsSchema,
      }),
    )
    .output(IserverSnapshotSchema),
  getV1ApiIserverMarketdataUnsubscribeall: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/marketdata/unsubscribeall',
      tags: ['Trading Market Data'],
      summary: 'Close All Backend Data Streams',
      description:
        'Instruct IServer to close all of its open backend data streams for all instruments.',
      successDescription: 'Indicates a successful request to unsubscribe all streams.',
    })
    .output(
      type({
        'unsubscribed?': type('boolean').describe(
          "The sole key 'unsubscribed' will have boolean value true.",
        ),
      }).describe('Indicates a successful request to unsubscribe all streams.'),
    ),
  getV1ApiIserverScannerParams: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/scanner/params',
      tags: ['Trading Scanner'],
      summary: 'Get Valid IServer Scanner Parameters',
      description:
        'Returns an xml file containing all available parameters to be sent for the Iserver scanner request.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .output(IserverScannerParamsSchema),
  getV1ApiIserverSecdefBondFilters: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/secdef/bond-filters',
      tags: ['Trading Contracts'],
      summary: 'Search Bond Filter Information',
      description:
        'Request a list of filters relating to a given Bond issuerID. The issuerId is retrieved from /iserver/secdef/search and can be used in /iserver/secdef/info?issuerId={issuerId} for retrieving conIds.',
      successDescription:
        'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
    })
    .input(
      type({
        symbol: type('string').describe('This should always be set to "BOND"'),
        issuerId: type('string').describe(
          'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
        ),
      }),
    )
    .output(BondFiltersResponseSchema),
  getV1ApiIserverSecdefInfo: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/secdef/info',
      tags: ['Trading Contracts'],
      summary: 'Instrument Attributes Detail',
      description: 'Returns the attributes of the instrument.',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(
      type({
        'conid?': type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        'sectype?': type('unknown').describe(
          'Security type of the requested contract of interest.',
        ),
        'month?': type('unknown').describe('Expiration month for the given derivative.'),
        'exchange?': type('unknown').describe(
          'Designate the exchange you wish to receive information for in relation to the contract.',
        ),
        'strike?': type('unknown').describe(
          'Set the strike price for the requested contract details',
        ),
        'right?': type("'C' | 'P'").describe(
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
        ),
        'issuerId?': type('string').describe('Set the issuerId for the given bond issuer type.'),
        'filters?': type('unknown').describe(
          'comma separted list of additional filters. Applicable when SecTyp is BOND',
        ),
      }),
    )
    .output(SecDefInfoResponseSchema),
  getV1ApiIserverSecdefStrikes: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/secdef/strikes',
      tags: ['Trading Contracts'],
      summary: 'Search Strikes For An Underlier',
      description:
        'Returns lists of valid strikes for options contracts on a given underlier, for all currently trading expirations. The /iserver/secdef/search endpoint must be called prior for the underlying. Otherwise empty arrays will return for "puts" and "calls".\n',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(
      type({
        conid: type('string').describe(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        sectype: type("'OPT' | 'FOP' | 'WAR'").describe(
          'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
        ),
        month: type('string').describe(
          'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
        ),
        'exchange?': type('string').describe(
          'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
        ),
      }),
    )
    .output(
      type({
        'call?': type(type('number').describe('strike price'))
          .array()
          .describe(
            'Array containing a series of comma separated values representing potential call strikes for the instrument.',
          ),
        'put?': type(type('number').describe('strike price'))
          .array()
          .describe(
            'Array containing a series of comma separated values representing potential put strikes for the instrument.',
          ),
      }),
    ),
  getV1ApiIserverWatchlists: oc
    .route({
      method: 'GET',
      path: '/v1/api/iserver/watchlists',
      tags: ['Trading Watchlists'],
      summary: 'Return All Saved Watchlists',
      description:
        'Returns all saved watchlists stored on IB backend for the username in use in the current Web API session.',
      successDescription: 'Historical data query successfully returned data.',
    })
    .input(type({ 'SC?': type("'USER_WATCHLIST'") }))
    .output(WatchlistsResponseSchema),
  getV1ApiPortfolioAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/accounts',
      tags: ['Trading Portfolio'],
      summary: 'List All Accounts',
      description: 'return accounts',
      successDescription: 'returned array with user account',
    })
    .output(
      type(AccountAttributesSchema)
        .array()
        .describe('Array of objects representing accounts in the structure.'),
    ),
  getV1ApiPortfolioPositionsConid: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/positions/{conid}',
      tags: ['Trading Portfolio'],
      summary: 'All Account Positions In An Instrument',
      description: 'Get positions in accounts for a given instrument (no secDef await control)',
      successDescription:
        'Object containing positions in the requested conid broken out by account.',
    })
    .input(
      type({
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument for which positions are requested.'),
      }),
    )
    .output(type({ '[string]': IndividualPositionSchema })),
  getV1ApiPortfolioSubaccounts: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/subaccounts',
      tags: ['Trading Portfolio'],
      summary: 'List All Subaccounts',
      description: 'Retrieve attributes of the subaccounts in the account structure.',
      successDescription: 'Array of objects representing accounts in the structure.',
    })
    .output(type(AccountAttributesSchema).array()),
  getV1ApiPortfolioSubaccounts2: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/subaccounts2',
      tags: ['Trading Portfolio'],
      summary: 'Portfolio Subaccounts (Large Account Structures)',
      description:
        'Used in tiered account structures (such as Financial Advisor and IBroker Accounts) to return a list of sub-accounts, paginated up to 1000 accounts per page, for which the user can view position and account-related information.  This endpoint must be called prior to calling other /portfolio endpoints for those sub-accounts. If you have less than 100 sub-accounts use /portfolio/subaccounts.  To query a list of accounts the user can trade, see /iserver/accounts.\n',
      successDescription: 'response with subaccount definitions',
    })
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Set if request should be made without caching.'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
          ),
        'pageSize?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
          .describe('Number of accounts to return per page.'),
      }),
    )
    .output(Subaccounts2ResponseSchema),
  getV1ApiPortfolioAccountIdAllocation: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/allocation',
      tags: ['Trading Portfolio'],
      summary: 'Account Allocations',
      description: "Get an account's allocations by asset class, sector group, and sector.",
      successDescription: 'response with allocations',
    })
    .input(
      type({
        accountId: type('string').describe('Account ID whose allocations are requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
        ),
      }),
    )
    .output(PortfolioAllocationsSchema),
  getV1ApiPortfolioAccountIdComboPositions: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/combo/positions',
      tags: ['Trading Portfolio'],
      summary: 'Combination Positions',
      description:
        'Provides all positions held in the account acquired as a combination, including values such as ratios, size, and market value.',
      successDescription: 'response with combo position definitions',
    })
    .input(
      type({
        'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Set if request should be made without caching.'),
      }),
    )
    .output(ComboPositionResponseSchema),
  getV1ApiPortfolioAccountIdLedger: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/ledger',
      tags: ['Trading Portfolio'],
      summary: 'Account Ledger',
      description: "Get the given account's ledger data detailing its balances by currency.",
      successDescription: 'ledger',
    })
    .input(
      type({
        accountId: type('string').describe('Account ID whose ledger data is requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
        ),
      }),
    )
    .output(LedgerSchema),
  getV1ApiPortfolioAccountIdMeta: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/meta',
      tags: ['Trading Portfolio'],
      summary: 'Account Attributes',
      description: "Get a single account's attributes and capabilities.",
      successDescription: "An account's attributes",
    })
    .input(
      type({ accountId: type('string').describe('Account ID whose attributes are requested.') }),
    )
    .output(AccountAttributesSchema),
  getV1ApiPortfolioAccountIdPositionConid: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/position/{conid}',
      tags: ['Trading Portfolio'],
      summary: 'Account Position In An Instrument',
      description: 'Get position for a given instrument in a single account.',
      successDescription: 'Position details by conid',
    })
    .input(
      type({
        accountId: type('string').describe(
          'Account ID whose position in the given instrument is requested.',
        ),
        conid: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Conid of the instrument whose position in the account is requested.'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
      }),
    )
    .output(IndividualPositionArraySchema),
  getV1ApiPortfolioAccountIdPositionsPageId: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/positions/{pageId}',
      tags: ['Trading Portfolio'],
      summary: 'Account Positions',
      description: 'Get all positions in an account.',
      successDescription: 'positions',
    })
    .input(
      type({
        accountId: type('string').describe('Account ID whose positions are requested.'),
        pageId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
          ),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'sort?': type('unknown').describe(
          'sorting of result positions by specified field. Defaulted to "name" field.',
        ),
        'direction?': type('unknown').describe(
          'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
        ),
        'waitForSecDef?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
          ),
      }),
    )
    .output(
      type(IndividualPositionSchema)
        .array()
        .describe('Array of objects reflecting all positions in the given account.'),
    ),
  getV1ApiPortfolioAccountIdSummary: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio/{accountId}/summary',
      tags: ['Trading Portfolio'],
      summary: 'Account Portfolio Summary',
      description: 'Returns detailed summary of account values, by segment where appropriate.',
      successDescription: 'response with summary definitions',
    })
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
        ),
      }),
    )
    .output(PortfolioSummarySchema),
  getV1ApiPortfolio2AccountIdPositions: oc
    .route({
      method: 'GET',
      path: '/v1/api/portfolio2/{accountId}/positions',
      tags: ['Trading Portfolio'],
      summary: 'Account Positions (NEW)',
      description:
        'Returns a list of positions for the given account. /v1/api/portfolio/accounts or /portfolio/subaccounts must be called prior to this endpoint. This endpoint provides near-real time updates and removes caching otherwise found in the /portfolio/{accountId}/positions/{pageId} endpoint.\n',
      successDescription: 'response with position details',
    })
    .input(
      type({
        accountId: type('string').describe('accountId'),
        'model?': type('string').describe(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        'direction?': type("'a' | 'd'").describe(
          'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
        ),
      }),
    )
    .output(Portfolio2PositionsSchema),
  getV1ApiSsoValidate: oc
    .route({
      method: 'GET',
      path: '/v1/api/sso/validate',
      tags: ['Trading Session'],
      summary: 'Validate SSO Web API Session',
      description: 'Validates the current session for the SSO user.',
      successDescription: 'An array of objects detailing contract information.',
    })
    .output(SsoValidateResponseSchema),
  getV1ApiTrsrvAllConids: oc
    .route({
      method: 'GET',
      path: '/v1/api/trsrv/all-conids',
      tags: ['Trading Contracts'],
      summary: 'List All Stock Conids By Exchange',
      description:
        'Send out a request to retrieve all contracts made available on a requested exchange. This returns all contracts that are tradable on the exchange, even those that are not using the exchange as their primary listing.',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(
      type({
        exchange: type('string').describe(
          'Exchange from which derivatives should be retrieved from.',
        ),
        'assetClass?': type('unknown').describe('asset class'),
      }),
    )
    .output(
      type(
        type({
          'ticker?': type('string').describe('The ticker symbol of the contract.'),
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The contract identifier of the returned contract.'),
          'exchange?': type('string').describe('The primary exchange of the returned contract.'),
        }),
      ).array(),
    ),
  getV1ApiTrsrvFutures: oc
    .route({
      method: 'GET',
      path: '/v1/api/trsrv/futures',
      tags: ['Trading Contracts'],
      summary: 'Search Futures By Symbol',
      description: 'Returns a list of non-expired future contracts for given symbol(s)',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(
      type({
        symbols: type('string').describe(
          'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
        ),
        'exchange?': type('string').describe('Primary listing exchange for the Future.'),
      }),
    )
    .output(FeaturesSchema),
  getV1ApiTrsrvSecdef: oc
    .route({
      method: 'GET',
      path: '/v1/api/trsrv/secdef',
      tags: ['Trading Contracts'],
      summary: 'Instrument Definition Detail',
      description: 'Returns a list of security definitions for the given conids.',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(type({ conids: type('string').describe('A comma separated series of contract IDs.') }))
    .output(TrsrvSecDefResponseSchema),
  getV1ApiTrsrvSecdefSchedule: oc
    .route({
      method: 'GET',
      path: '/v1/api/trsrv/secdef/schedule',
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule By Symbol',
      description: 'Returns the trading schedule up to a month for the requested contract.',
      successDescription: 'Returns the trading schedule up to a month for the requested contract.',
    })
    .input(
      type({
        assetClass: type(
          "'STK' | 'OPT' | 'FUT' | 'CFD' | 'WAR' | 'SWP' | 'FND' | 'BND' | 'ICS'",
        ).describe(
          'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
        ),
        symbol: type('string').describe('Specify the symbol for your contract.'),
        'exchange?': type('string').describe('Specify the primary exchange of your contract.'),
        'exchangeFilter?': type('string').describe(
          'Specify all exchanges you want to retrieve data from.',
        ),
      }),
    )
    .output(TradingScheduleSchema),
  getV1ApiTrsrvStocks: oc
    .route({
      method: 'GET',
      path: '/v1/api/trsrv/stocks',
      tags: ['Trading Contracts'],
      summary: 'Search Stocks By Symbol',
      description: 'Returns an object contains all stock contracts for given symbol(s)',
      successDescription: "Successful response containing a contract's security definition.",
    })
    .input(
      type({
        symbols: type('string').describe(
          'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
        ),
      }),
    )
    .output(StocksSchema),
  getV1ApiWs: oc
    .route({
      method: 'GET',
      path: '/v1/api/ws',
      tags: ['Trading Websocket'],
      summary: 'Open Websocket',
      description: 'Open websocket.',
    })
    .input(type({ 'bearer_token?': type('string'), 'oauth_token?': type('string') })),
  putV1ApiFyiDeliveryoptionsEmail: oc
    .route({
      method: 'PUT',
      path: '/v1/api/fyi/deliveryoptions/email',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Email Delivery',
      description: "Enable or disable your account's primary email to receive notifications.",
      successDescription: 'Successfully enabled or disabled your email notifications.',
    })
    .input(
      type({
        enabled: type('unknown').describe(
          'Enable or disable your email. Value format: true: Enable; false: Disable\n',
        ),
      }),
    )
    .output(FyiVTSchema),
  putV1ApiFyiNotificationsNotificationId: oc
    .route({
      method: 'PUT',
      path: '/v1/api/fyi/notifications/{notificationId}',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark Notification Read',
      description: 'Mark a particular notification message as read or unread.',
      successDescription: 'Successfully enabled or disabled your email notifications.',
    })
    .input(
      type({
        notificationId: type('unknown').describe(
          'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
        ),
      }),
    )
    .output(NotificationReadAcknowledgeSchema),
  deleteV1ApiFyiDeliveryoptionsDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/api/fyi/deliveryoptions/{deviceId}',
      tags: ['Trading FYIs and Notifications'],
      summary: 'Delete A Device',
      description: 'Delete a specific device from our saved list of notification devices.',
      successDescription:
        'No response message is returned. Instead, you will only receive an empty string with a 200 OK status code indicating a successfully deleted account.',
    })
    .input(
      type({
        deviceId: type('unknown').describe(
          "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
        ),
      }),
    ),
  deleteV1ApiIserverAccountAccountIdAlertAlertId: oc
    .route({
      method: 'DELETE',
      path: '/v1/api/iserver/account/{accountId}/alert/{alertId}',
      tags: ['Trading Alerts'],
      summary: 'Delete An Alert',
      description:
        'Permanently delete an existing alert. Deleting an MTA alert will reset it to the default state.',
      successDescription: 'An object containing details on the deleted endpoint.',
    })
    .input(
      type({
        accountId: type('string'),
        alertId: type('string').describe(
          'order_id returned from the original alert creation, or from the list of available alerts.',
        ),
      }),
    )
    .output(AlertDeletionResponseSchema),
}
