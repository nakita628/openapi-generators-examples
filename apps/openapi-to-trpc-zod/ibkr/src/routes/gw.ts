import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({ accountId: z.string().exactOptional(), externalId: z.string().exactOptional() }),
    )
    .output(z.xor([FileDetailsResponseSchema, ResponseFileResponseSchema]))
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
      z.object({
        accountId: z.string(),
        type: z.enum(['pending', 'registration']).default('registration').exactOptional(),
      }),
    )
    .output(z.xor([RegistrationTasksResponseSchema, PendingTasksResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1AccountsAccountIdTasks: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(z.array(TaskActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdTasks: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(z.array(TaskActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BalancesQuery: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        instruction: z.xor([QueryWithdrawableCashEquitySchema]),
      }),
    )
    .output(z.union([QueryWithdrawableCashEquityResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructions: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instruction: z.xor([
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'QUERY_BANK_INSTRUCTION',
          'QUERY_RECENT_RECURRING_EVENTS',
          'QUERY_RECURRING_INSTRUCTIONS',
        ]),
        instruction: z.xor([
          QueryBankInstructionSchema,
          QueryRecentRecurringEventsSchema,
          QueryRecurringInstructionsSchema,
        ]),
      }),
    )
    .output(
      z.union([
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'ACH_INSTRUCTION',
          'OPEN_BANKING_INSTRUCTION',
          'WITHDRAWAL_INSTRUCTION',
          'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
          'DELETE_BANK_INSTRUCTION',
          'PREDEFINED_DESTINATION_INSTRUCTION',
          'EDDA_INSTRUCTION',
        ]),
        instructions: z.array(z.any()),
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
          'ISA_TRANSFER',
        ]),
        instruction: z.xor([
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: z.array(z.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfers: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
        instruction: z.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersQuery: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
        instruction: z.xor([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
      }),
    )
    .output(
      z.union([
        QueryWithdrawableAmountsResponseSchema,
        QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersBulk: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
        instructions: z.array(z.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancel: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('CANCEL_INSTRUCTION'),
        instruction: CancelInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancelBulk: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('CANCEL_INSTRUCTION'),
        instructions: z.array(z.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsQuery: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('QUERY_RECENT_INSTRUCTIONS'),
        instruction: QueryRecentInstructionsSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfers: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
        instruction: InternalPositionTransferInstructionSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfersBulk: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
        instructions: z.array(z.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfers: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
        instruction: InternalCashTransferInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfersBulk: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
        instructions: z.array(z.any()),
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
    .output(z.array(TaxVoucherDTOSchema))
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instruction: z.xor([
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.enum([
          'DWAC',
          'FOP',
          'COMPLEX_ASSET_TRANSFER',
          'EXTERNAL_POSITION_TRANSFER',
        ]),
        instructions: z.array(z.any()),
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdStatus: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(AccountStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdStatus: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(AccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      z.object({
        requestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        type: z.enum(['response', 'update']),
      }),
    )
    .output(z.xor([AmRequestStatusResponseSchema, StatusResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      z.object({
        requestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AmRequestStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsLoginMessages: t.procedure
    .input(z.object({ loginMessageRequest: LoginMessageRequestSchema }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsStatus: t.procedure
    .input(z.object({ accountStatusRequest: AccountStatusRequestSchema }))
    .output(AccountStatusBulkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdDetails: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(AccountDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdKyc: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(Au10TixDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdLoginMessages: t.procedure
    .input(z.object({ accountId: z.string(), type: z.string().exactOptional() }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ClientInstructionsClientInstructionId: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        clientInstructionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    )
    .output(
      z.union([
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
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionType: z.string(),
      }),
    )
    .output(GetBrokerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EnumerationsEnumerationType: t.procedure
    .input(
      z.object({
        enumeration: EnumerationTypeSchema,
        currency: z.string().exactOptional(),
        ibEntity: z.string().exactOptional(),
        mdStatusNonPro: z.string().exactOptional(),
        'form-number': z.string().exactOptional(),
        language: z
          .enum([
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
          ])
          .exactOptional(),
        accountId: z.string().exactOptional(),
        userName: z.string().exactOptional(),
        type: z.string().exactOptional(),
        citizenship: z.array(z.string()).exactOptional(),
      }),
    )
    .output(EnumerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Forms: t.procedure
    .input(
      z.object({
        formNo: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        getDocs: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
        language: z.string().exactOptional(),
        projection: z.enum(['PAYLOAD', 'DOCS', 'NONE']).default('NONE').exactOptional(),
      }),
    )
    .output(FormFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1FormsRequiredForms: t.procedure
    .input(z.object({ requiredFormsRequest: RequiredFormsRequestSchema }))
    .output(RequiredFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionSetsInstructionSetId: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionSetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    )
    .output(BulkMultiStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionsInstructionId: t.procedure
    .input(
      z.object({
        'client-id': z.string().meta({ examples: ['abc123'] }),
        instructionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [-1988905739] }),
      }),
    )
    .output(
      z.union([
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
    .input(z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }), type: z.string() }))
    .output(GetParticipatingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Requests: t.procedure
    .input(z.object({ requestDetails: RequestDetailsRequestSchema }))
    .output(RequestDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsAccount: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        accountId: z
          .string()
          .max(64)
          .meta({ examples: ['U1000000'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(AccountRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsIds: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(MasterRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsList: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(2147483647n))
          .meta({ examples: [2001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(ListDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsListsIds: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(MasterListIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestriction: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        restrictionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ examples: [1001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(RestrictionDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestrictionScope: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        restrictionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ examples: [1001] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(RestrictionScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsUser: t.procedure
    .input(
      z.object({
        masterUserName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        userName: z
          .string()
          .max(64)
          .meta({ examples: ['user1'] }),
        isEmpTrack: z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
      }),
    )
    .output(UserRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1StatementsAvailable: t.procedure
    .input(z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) }))
    .output(GetAvailableStmtDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxDocumentsAvailable: t.procedure
    .input(
      z.object({
        accountId: z.string().meta({ examples: ['UXXXX'] }),
        year: z.string().meta({ examples: ['2024'] }),
      }),
    )
    .output(GetAvailableTaxFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersActiveCountries: t.procedure.output(z.array(CountrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1TaxVouchersDividends: t.procedure
    .input(z.object({ custAcctId: z.string(), year: z.string(), countryCode: z.string() }))
    .output(z.array(DividendDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersYears: t.procedure
    .output(
      z.array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2023] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdDownload: t.procedure
    .input(z.object({ requestPublicId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdState: t.procedure
    .input(z.object({ requestPublicId: z.string() }))
    .output(TaxVoucherDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TradeConfirmationsAvailable: t.procedure
    .input(z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) }))
    .output(GetAvailableTradeConfirmationDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ValidationsUsernamesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserNameAvailableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
