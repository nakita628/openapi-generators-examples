import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountDetailsResponseSchema,
  AccountRestrictionsResponseSchema,
  AccountStatusBulkResponseSchema,
  AccountStatusRequestSchema,
  AccountStatusResponseSchema,
  AchInstructionSchema,
  AmRequestStatusResponseSchema,
  AsynchronousInstructionResponseSchema,
  AsynchronousInstructionSetResponseSchema,
  Au10TixDetailResponseSchema,
  BulkMultiStatusResponseSchema,
  CSVResponseSchema,
  CancelInstructionSchema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  CountrySchema,
  CreateBrowserSessionResponseSchema,
  CreateSessionResponseSchema,
  DeleteBankInstructionSchema,
  DepositFundsInstructionSchema,
  DepositFundsPollingResponseSchema,
  DividendDTOSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  EchoResponseSchema,
  EddaInstructionSchema,
  EnumerationResponseSchema,
  EnumerationTypeSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  FormFileResponseSchema,
  GetAvailableStmtDatesResponseSchema,
  GetAvailableTaxFormsResponseSchema,
  GetAvailableTradeConfirmationDatesResponseSchema,
  GetBrokerListResponseSchema,
  GetParticipatingListResponseSchema,
  GetStatementsResponseSchema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  IsaTransferInstructionSchema,
  ListDetailsResponseSchema,
  LoginMessageRequestSchema,
  LoginMessageResponseSchema,
  MasterListIdsResponseSchema,
  MasterRestrictionsResponseSchema,
  OpenBankingInstructionSchema,
  PendingTasksResponseSchema,
  PredefinedDestinationInstructionSchema,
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
  RegistrationTasksResponseSchema,
  RequestDetailsRequestSchema,
  RequestDetailsResponseSchema,
  RequiredFormsRequestSchema,
  RequiredFormsResponseSchema,
  ResponseFileResponseSchema,
  RestrictionDetailsResponseSchema,
  RestrictionScopeResponseSchema,
  StatusResponseSchema,
  StmtRequestSchema,
  SynchronousInstructionResponseSchema,
  TaskActionResponseSchema,
  TaxFormRequestSchema,
  TaxFormResponseSchema,
  TaxVoucherDTOSchema,
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TraditionalBankInstructionVerificationSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from '../components'

export const getGwApiV1Accounts = os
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
  .input(v.object({ accountId: v.optional(v.string()), externalId: v.optional(v.string()) }))
  .output(v.union([FileDetailsResponseSchema, ResponseFileResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1Accounts = os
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
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGwApiV1Accounts = os
  .route({
    method: 'PATCH',
    path: '/gw/api/v1/accounts',
    tags: ['Account Management Accounts'],
    summary: 'Update Account',
    description:
      'Update information for an existing accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Update information for an existing accountId',
  })
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1AccountsDocuments = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/accounts/documents',
    tags: ['Account Management Accounts'],
    summary: 'Submit General Agreements And Disclosures',
    description:
      'Provides mechanism to submit Agreements and Disclosures to IBKR once a day instead of with each application. We store these documents on the servers and will use them for new application requests submitted that day.<ul><li>Documents will need to be submitted once a day (before the Applications are submitted). PDFs will be displayed and submitted as is- no changes/edits will be made to the actual PDF files.</li><li>This end-point will not process any Tax Form Documents. Tax Form document should be submitted with every application</li><li>If submitted in the morning, you only need to include the Tax Form attachment for each applicant. Otherwise, you will need to include PDFs with each application (Create Account).</li></ul><br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Submit standard agreements and disclosures',
  })
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsAccountIdTasks = os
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
  .input(
    v.object({
      accountId: v.string(),
      type: v.optional(v.optional(v.picklist(['pending', 'registration']), 'registration')),
    }),
  )
  .output(v.union([RegistrationTasksResponseSchema, PendingTasksResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1AccountsAccountIdTasks = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/accounts/{accountId}/tasks',
    tags: ['Account Management Accounts'],
    summary: 'Assign Tasks',
    description:
      'Task can be assigned from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Task can be assigned from this api',
  })
  .input(v.object({ accountId: v.string() }))
  .output(v.array(TaskActionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGwApiV1AccountsAccountIdTasks = os
  .route({
    method: 'PATCH',
    path: '/gw/api/v1/accounts/{accountId}/tasks',
    tags: ['Account Management Accounts'],
    summary: 'Update Tasks Status',
    description:
      'Task status can be updated from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Task status can be updated from this api',
  })
  .input(v.object({ accountId: v.string() }))
  .output(v.array(TaskActionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1BalancesQuery = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
      instruction: v.union([QueryWithdrawableCashEquitySchema]),
    }),
  )
  .output(v.union([QueryWithdrawableCashEquityResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1BankInstructions = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'ACH_INSTRUCTION',
        'OPEN_BANKING_INSTRUCTION',
        'WITHDRAWAL_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'DELETE_BANK_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'EDDA_INSTRUCTION',
      ]),
      instruction: v.union([
        TraditionalBankInstructionVerificationSchema,
        AchInstructionSchema,
        OpenBankingInstructionSchema,
        WithdrawalBankInstructionSchema,
        DeleteBankInstructionSchema,
        PredefinedDestinationInstructionSchema,
        EddaInstructionSchema,
      ]),
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1BankInstructionsQuery = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'QUERY_BANK_INSTRUCTION',
        'QUERY_RECENT_RECURRING_EVENTS',
        'QUERY_RECURRING_INSTRUCTIONS',
      ]),
      instruction: v.union([
        QueryBankInstructionSchema,
        QueryRecentRecurringEventsSchema,
        QueryRecurringInstructionsSchema,
      ]),
    }),
  )
  .output(
    v.union([
      QueryRecentRecurringEventResponseSchema,
      QueryBankInstructionResponseSchema,
      QueryRecurringInstructionsResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1BankInstructionsBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'ACH_INSTRUCTION',
        'OPEN_BANKING_INSTRUCTION',
        'WITHDRAWAL_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'DELETE_BANK_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'EDDA_INSTRUCTION',
      ]),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1EchoSignedJwt = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/echo/signed-jwt',
    tags: ['Utilities Echo'],
    summary: 'Echo A Request With Signed JWT Security Policy Back After Validation.',
    description: '<br>**Scope**: `echo.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Returns a JSON object containing the request parameters.',
  })
  .output(EchoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1ExternalAssetTransfers = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'DWAC',
        'FOP',
        'COMPLEX_ASSET_TRANSFER',
        'EXTERNAL_POSITION_TRANSFER',
        'ISA_TRANSFER',
      ]),
      instruction: v.union([
        FopInstructionSchema,
        DwacInstructionSchema,
        ComplexAssetTransferInstructionSchema,
        ExternalPositionTransferSchema,
        IsaTransferInstructionSchema,
      ]),
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1ExternalAssetTransfersBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'DWAC',
        'FOP',
        'COMPLEX_ASSET_TRANSFER',
        'EXTERNAL_POSITION_TRANSFER',
      ]),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1ExternalCashTransfers = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
      instruction: v.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1ExternalCashTransfersQuery = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
      instruction: v.union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
    }),
  )
  .output(
    v.union([
      QueryWithdrawableAmountsResponseSchema,
      QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1ExternalCashTransfersBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InstructionsCancel = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('CANCEL_INSTRUCTION'),
      instruction: CancelInstructionSchema,
    }),
  )
  .output(SynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InstructionsCancelBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('CANCEL_INSTRUCTION'),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InstructionsQuery = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('QUERY_RECENT_INSTRUCTIONS'),
      instruction: QueryRecentInstructionsSchema,
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InternalAssetTransfers = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
      instruction: InternalPositionTransferInstructionSchema,
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InternalAssetTransfersBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InternalCashTransfers = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
      instruction: InternalCashTransferInstructionSchema,
    }),
  )
  .output(SynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1InternalCashTransfersBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1Restrictions = os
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
  .output(CSVResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1RestrictionsVerify = os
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
  .output(CSVResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1SsoBrowserSessions = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/sso-browser-sessions',
    tags: ['Authorization SSO Browser Sessions'],
    summary: 'Create SSO Browser Session.',
    description: '<br>**Scope**: `sso-browser-sessions.write`<br>**Security Policy**: `Signed JWT`',
    successDescription:
      'Create a Single Sign On (SSO) to access the IBKR hosted portal (White Branded).',
  })
  .output(CreateBrowserSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1SsoSessions = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/sso-sessions',
    tags: ['Authorization SSO Sessions'],
    summary: 'Create A New SSO Session On Behalf Of An End-user.',
    description: '<br>**Scope**: `sso-sessions.write`<br>**Security Policy**: `Signed JWT`',
    successDescription:
      'Returns a JSON object containing a reference to the newly created SSO session.',
  })
  .output(CreateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1Statements = os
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
  .output(GetStatementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1TaxDocuments = os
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
  .output(TaxFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1TaxVouchers = os
  .route({
    method: 'POST',
    path: '/gw/api/v1/tax-vouchers',
    tags: ['Third Parties Tax Vouchers'],
    summary: 'Create Tax Voucher Requests',
    description:
      'Creates tax voucher requests from a signed JWT payload. The request body must be a signed OAuth2 JWT (text/plain) whose decoded payload contains the list of tax voucher requests.<br><br>**Scope**: `tax-vouchers.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Tax voucher requests created successfully',
  })
  .output(v.array(TaxVoucherDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV1TradeConfirmations = os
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
  .output(TradeConfirmationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV2ExternalAssetTransfers = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'DWAC',
        'FOP',
        'COMPLEX_ASSET_TRANSFER',
        'EXTERNAL_POSITION_TRANSFER',
      ]),
      instruction: v.union([
        FopInstructionV2Schema,
        DwacInstructionV2Schema,
        ComplexAssetTransferInstructionV2Schema,
        ExternalPositionTransferV2Schema,
      ]),
    }),
  )
  .output(AsynchronousInstructionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGwApiV2ExternalAssetTransfersBulk = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.picklist([
        'DWAC',
        'FOP',
        'COMPLEX_ASSET_TRANSFER',
        'EXTERNAL_POSITION_TRANSFER',
      ]),
      instructions: v.array(v.any()),
    }),
  )
  .output(AsynchronousInstructionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsAccountIdStatus = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/accounts/{accountId}/status',
    tags: ['Account Management Accounts'],
    summary: 'Get Status By Account',
    description:
      'Query status of account by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Query status of account by accountId.',
  })
  .input(v.object({ accountId: v.string() }))
  .output(AccountStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGwApiV1AccountsAccountIdStatus = os
  .route({
    method: 'PATCH',
    path: '/gw/api/v1/accounts/{accountId}/status',
    tags: ['Account Management Accounts'],
    summary: 'Update Status By Account',
    description:
      'Query status of account by accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
    successDescription: 'Query status of account by accountId.',
  })
  .input(v.object({ accountId: v.string() }))
  .output(AccountStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RequestsRequestIdStatus = os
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
    v.object({
      requestId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.picklist(['response', 'update']),
    }),
  )
  .output(v.union([AmRequestStatusResponseSchema, StatusResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGwApiV1RequestsRequestIdStatus = os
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
    v.object({
      requestId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(AmRequestStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsLoginMessages = os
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
  .input(v.object({ loginMessageRequest: LoginMessageRequestSchema }))
  .output(LoginMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsStatus = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/accounts/status',
    tags: ['Account Management Accounts'],
    summary: 'Get Account Status: Bulk Request',
    description:
      "Query status of all accounts associated with ‘Client ID'<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
    successDescription: "Query status of all accounts associated with ‘Client ID'",
  })
  .input(v.object({ accountStatusRequest: AccountStatusRequestSchema }))
  .output(AccountStatusBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsAccountIdDetails = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/accounts/{accountId}/details',
    tags: ['Account Management Accounts'],
    summary: 'Get Account Information',
    description: '<br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
    successDescription:
      'View information associated with account including contact data, financial information and trading configuration.',
  })
  .input(v.object({ accountId: v.string() }))
  .output(AccountDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsAccountIdKyc = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/accounts/{accountId}/kyc',
    tags: ['Account Management Accounts'],
    summary: 'Retrieve Au10Tix URL',
    description:
      'Generate URL address to complete real-time KYC verification using Au10Tix<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Generate URL address to complete real-time KYC verification using Au10Tix',
  })
  .input(v.object({ accountId: v.string() }))
  .output(Au10TixDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1AccountsAccountIdLoginMessages = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/accounts/{accountId}/login-messages',
    tags: ['Account Management Accounts'],
    summary: 'Get Login Message By Account',
    description:
      'Query login messages assigned by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Query login messages assigned by accountId',
  })
  .input(v.object({ accountId: v.string(), type: v.optional(v.string()) }))
  .output(LoginMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1ClientInstructionsClientInstructionId = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      clientInstructionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [-1988905739] }),
      ),
    }),
  )
  .output(
    v.union([
      InstructionPollingResponseSchema,
      InstructionResponseSchema,
      QueryRecentInstructionResponseSchema,
      DepositFundsPollingResponseSchema,
      QueryIRAContributionsResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1EchoHttps = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/echo/https',
    tags: ['Utilities Echo'],
    summary: 'Echo A Request With HTTPS Security Policy Back After Validation.',
    description: '<br>**Scope**: `echo.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Returns a JSON object containing the request parameters.',
  })
  .output(EchoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1EnumerationsComplexAssetTransfer = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/enumerations/complex-asset-transfer',
    tags: ['Account Management Utilities'],
    summary: 'Get A List Of Participating Brokers For The Given Asset Type',
    description:
      'Get list of brokers supported for given asset transfer type<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Returns list of brokers supported for given asset type',
  })
  .input(
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionType: v.string(),
    }),
  )
  .output(GetBrokerListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1EnumerationsEnumerationType = os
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
    v.object({
      enumeration: EnumerationTypeSchema,
      currency: v.optional(v.string()),
      ibEntity: v.optional(v.string()),
      mdStatusNonPro: v.optional(v.string()),
      'form-number': v.optional(v.string()),
      language: v.optional(
        v.picklist([
          'en',
          'ar',
          'de',
          'es',
          'fr',
          'he',
          'hu',
          'it',
          'ja',
          'nl',
          'pt',
          'ru',
          'zh_CN',
          'zh_TW',
        ]),
      ),
      accountId: v.optional(v.string()),
      userName: v.optional(v.string()),
      type: v.optional(v.string()),
      citizenship: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(EnumerationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1Forms = os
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
    v.object({
      formNo: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      getDocs: v.optional(v.string()),
      fromDate: v.optional(v.string()),
      toDate: v.optional(v.string()),
      language: v.optional(v.string()),
      projection: v.optional(v.optional(v.picklist(['PAYLOAD', 'DOCS', 'NONE']), 'NONE')),
    }),
  )
  .output(FormFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1FormsRequiredForms = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/forms/required-forms',
    tags: ['Account Management Utilities'],
    summary: 'Get Required Forms',
    description:
      'Get required forms<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Get required forms',
  })
  .input(v.object({ requiredFormsRequest: RequiredFormsRequestSchema }))
  .output(RequiredFormsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1InstructionSetsInstructionSetId = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionSetId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [-1988905739] }),
      ),
    }),
  )
  .output(BulkMultiStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1InstructionsInstructionId = os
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
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      instructionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [-1988905739] }),
      ),
    }),
  )
  .output(
    v.union([
      InstructionPollingResponseSchema,
      InstructionResponseSchema,
      QueryRecentInstructionResponseSchema,
      DepositFundsPollingResponseSchema,
      QueryIRAContributionsResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1ParticipatingBanks = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/participating-banks',
    tags: ['Account Management Utilities'],
    summary: 'Get Participating Banks',
    description:
      'Get list of banks which support banking connection with Interactive Brokers.<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Returns the list of participating banks.',
  })
  .input(
    v.object({
      'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      type: v.string(),
    }),
  )
  .output(GetParticipatingListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1Requests = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/requests',
    tags: ['Account Management Utilities'],
    summary: "Get Requests' Details By Timeframe",
    description:
      "Fetch Requests' Details By Timeframe<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
    successDescription: "Fetch Requests' Details By Timeframe",
  })
  .input(v.object({ requestDetails: RequestDetailsRequestSchema }))
  .output(RequestDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsAccount = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['U1000000'] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(AccountRestrictionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsIds = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(MasterRestrictionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsList = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      listId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(2147483647n),
        ),
        v.metadata({ examples: [2001] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(ListDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsListsIds = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(MasterListIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsRestriction = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      restrictionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.metadata({ examples: [1001] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(RestrictionDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsRestrictionScope = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      restrictionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.metadata({ examples: [1001] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(RestrictionScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1RestrictionsUser = os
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
    v.object({
      masterUserName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      userName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['user1'] }),
      ),
      isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
    }),
  )
  .output(UserRestrictionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1StatementsAvailable = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/statements/available',
    tags: ['Account Management Reports'],
    summary: 'Fetch Available Daily, Monthly, And Annual Report Dates For An Account Id',
    description:
      '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Returns a JSON object containing the available report dates.',
  })
  .input(v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }))
  .output(GetAvailableStmtDatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxDocumentsAvailable = os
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
  .input(
    v.object({
      accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })),
      year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
    }),
  )
  .output(GetAvailableTaxFormsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxVouchersActiveCountries = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/tax-vouchers/active-countries',
    tags: ['Third Parties Tax Vouchers'],
    summary: 'Get Active Country List',
    description:
      'Returns the list of active countries eligible for tax voucher requests, including applicable fees and currencies<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Country list returned successfully',
  })
  .output(v.array(CountrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxVouchersDividends = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/tax-vouchers/dividends',
    tags: ['Third Parties Tax Vouchers'],
    summary: 'Fetch Dividend Details',
    description:
      'Retrieves dividend details for the given customer account, year, and country.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'List of dividends returned successfully',
  })
  .input(v.object({ custAcctId: v.string(), year: v.string(), countryCode: v.string() }))
  .output(v.array(DividendDTOSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxVouchersYears = os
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
    v.array(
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
        v.metadata({ examples: [2023] }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxVouchersRequestIdDownload = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/tax-vouchers/{requestId}/download',
    tags: ['Third Parties Tax Vouchers'],
    summary: 'Download Tax Voucher File',
    description:
      'Downloads the tax voucher PDF file for the given tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'File downloaded successfully',
  })
  .input(v.object({ requestPublicId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TaxVouchersRequestIdState = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/tax-vouchers/{requestId}/state',
    tags: ['Third Parties Tax Vouchers'],
    summary: 'Get Tax Voucher Request State',
    description:
      'Returns the current state of a tax voucher request by tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Tax voucher state returned successfully',
  })
  .input(v.object({ requestPublicId: v.string() }))
  .output(TaxVoucherDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1TradeConfirmationsAvailable = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/trade-confirmations/available',
    tags: ['Account Management Reports'],
    summary: 'Fetch List Of Available Trade Confirmation Dates, For A Specific Account Id',
    description:
      '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Returns a JSON object containing the available user-traded dates.',
  })
  .input(v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }))
  .output(GetAvailableTradeConfirmationDatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGwApiV1ValidationsUsernamesUsername = os
  .route({
    method: 'GET',
    path: '/gw/api/v1/validations/usernames/{username}',
    tags: ['Account Management Utilities'],
    summary: 'Verify User Availability',
    description:
      'Verify whether user is valid and available<br><br>**Scope**: `accounts.read` OR `validations.read`<br>**Security Policy**: `HTTPS`',
    successDescription: 'Verify whether user is valid and available',
  })
  .input(v.object({ username: v.string() }))
  .output(UserNameAvailableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
