import { initTRPC, TRPCError } from '@trpc/server'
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
  TaxVoucherJWTListWrapperSchema,
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TraditionalBankInstructionVerificationSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from '../components'

const t = initTRPC.create()

export const gwRouter = t.router({
  getGwApiV1Accounts: t.procedure
    .input(v.partial(v.object({ accountId: v.string(), externalId: v.string() })))
    .output(v.union([FileDetailsResponseSchema, ResponseFileResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Accounts: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchGwApiV1Accounts: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1AccountsDocuments: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1AccountsAccountIdTasks: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        type: v.optional(v.picklist(['pending', 'registration']), 'registration'),
      }),
    )
    .output(v.union([RegistrationTasksResponseSchema, PendingTasksResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1AccountsAccountIdTasks: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(v.array(TaskActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdTasks: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(v.array(TaskActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BalancesQuery: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        instruction: v.union([QueryWithdrawableCashEquitySchema]),
      }),
    )
    .output(v.union([QueryWithdrawableCashEquityResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsQuery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1EchoSignedJwt: t.procedure.output(EchoResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1ExternalAssetTransfers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalAssetTransfersBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfers: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
        instruction: v.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersQuery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersBulk: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
        instructions: v.array(v.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancel: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('CANCEL_INSTRUCTION'),
        instruction: CancelInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancelBulk: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('CANCEL_INSTRUCTION'),
        instructions: v.array(v.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsQuery: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('QUERY_RECENT_INSTRUCTIONS'),
        instruction: QueryRecentInstructionsSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfers: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfersBulk: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
        instructions: v.array(v.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfers: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
        instruction: InternalCashTransferInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfersBulk: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
        instructions: v.array(v.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Restrictions: t.procedure.output(CSVResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1RestrictionsVerify: t.procedure.output(CSVResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1SsoBrowserSessions: t.procedure
    .output(CreateBrowserSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1SsoSessions: t.procedure.output(CreateSessionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1Statements: t.procedure
    .input(StmtRequestSchema)
    .output(GetStatementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxDocuments: t.procedure
    .input(TaxFormRequestSchema)
    .output(TaxFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxVouchers: t.procedure
    .input(TaxVoucherJWTListWrapperSchema)
    .output(v.array(TaxVoucherDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TradeConfirmations: t.procedure
    .input(TradeConfirmationRequestSchema)
    .output(TradeConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfersBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdStatus: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(AccountStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdStatus: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(AccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      v.object({
        requestId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.picklist(['response', 'update']),
      }),
    )
    .output(v.union([AmRequestStatusResponseSchema, StatusResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      v.object({
        requestId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AmRequestStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsLoginMessages: t.procedure
    .input(v.object({ loginMessageRequest: LoginMessageRequestSchema }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsStatus: t.procedure
    .input(v.object({ accountStatusRequest: AccountStatusRequestSchema }))
    .output(AccountStatusBulkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdDetails: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(AccountDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdKyc: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(Au10TixDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdLoginMessages: t.procedure
    .input(v.object({ accountId: v.string(), type: v.optional(v.string()) }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ClientInstructionsClientInstructionId: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        clientInstructionId: v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EchoHttps: t.procedure.output(EchoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1EnumerationsComplexAssetTransfer: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionType: v.string(),
      }),
    )
    .output(GetBrokerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EnumerationsEnumerationType: t.procedure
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
        citizenship: v.optional(v.array(v.string())),
      }),
    )
    .output(EnumerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Forms: t.procedure
    .input(
      v.object({
        formNo: v.optional(
          v.array(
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
        ),
        getDocs: v.optional(v.string()),
        fromDate: v.optional(v.string()),
        toDate: v.optional(v.string()),
        language: v.optional(v.string()),
        projection: v.optional(v.picklist(['PAYLOAD', 'DOCS', 'NONE']), 'NONE'),
      }),
    )
    .output(FormFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1FormsRequiredForms: t.procedure
    .input(v.object({ requiredFormsRequest: RequiredFormsRequestSchema }))
    .output(RequiredFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionSetsInstructionSetId: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionSetId: v.pipe(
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
          v.metadata({ examples: [-1988905739] }),
        ),
      }),
    )
    .output(BulkMultiStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionsInstructionId: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        instructionId: v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ParticipatingBanks: t.procedure
    .input(
      v.object({
        'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        type: v.string(),
      }),
    )
    .output(GetParticipatingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Requests: t.procedure
    .input(v.object({ requestDetails: RequestDetailsRequestSchema }))
    .output(RequestDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsAccount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsIds: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsList: t.procedure
    .input(
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        listId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsListsIds: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestriction: t.procedure
    .input(
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        restrictionId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestrictionScope: t.procedure
    .input(
      v.object({
        masterUserName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.metadata({ examples: ['user1'] }),
        ),
        restrictionId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsUser: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1StatementsAvailable: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }))
    .output(GetAvailableStmtDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxDocumentsAvailable: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })),
        year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
      }),
    )
    .output(GetAvailableTaxFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersActiveCountries: t.procedure.output(v.array(CountrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1TaxVouchersDividends: t.procedure
    .input(v.object({ custAcctId: v.string(), year: v.string(), countryCode: v.string() }))
    .output(v.array(DividendDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersYears: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdDownload: t.procedure
    .input(v.object({ requestPublicId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdState: t.procedure
    .input(v.object({ requestPublicId: v.string() }))
    .output(TaxVoucherDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TradeConfirmationsAvailable: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }))
    .output(GetAvailableTradeConfirmationDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ValidationsUsernamesUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserNameAvailableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
