import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([FileDetailsResponseSchema, ResponseFileResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Accounts: t.procedure
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1Accounts: t.procedure
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1AccountsDocuments: t.procedure
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          type: Schema.Literals(['pending', 'registration']).pipe(
            Schema.withDecodingDefault(Effect.succeed('registration')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([RegistrationTasksResponseSchema, PendingTasksResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1AccountsAccountIdTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskActionResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskActionResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BalancesQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
          instruction: Schema.Union([QueryWithdrawableCashEquitySchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([QueryWithdrawableCashEquityResponseSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instruction: Schema.Union([
            TraditionalBankInstructionVerificationSchema,
            AchInstructionSchema,
            OpenBankingInstructionSchema,
            WithdrawalBankInstructionSchema,
            DeleteBankInstructionSchema,
            PredefinedDestinationInstructionSchema,
            EddaInstructionSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'QUERY_BANK_INSTRUCTION',
            'QUERY_RECENT_RECURRING_EVENTS',
            'QUERY_RECURRING_INSTRUCTIONS',
          ]),
          instruction: Schema.Union([
            QueryBankInstructionSchema,
            QueryRecentRecurringEventsSchema,
            QueryRecurringInstructionsSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          QueryRecentRecurringEventResponseSchema,
          QueryBankInstructionResponseSchema,
          QueryRecurringInstructionsResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1EchoSignedJwt: t.procedure
    .output(Schema.toStandardSchemaV1(EchoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalAssetTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
            'ISA_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionSchema,
            DwacInstructionSchema,
            ComplexAssetTransferInstructionSchema,
            ExternalPositionTransferSchema,
            IsaTransferInstructionSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalAssetTransfersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instruction: Schema.Union([
            DepositFundsInstructionSchema,
            WithdrawFundsInstructionSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
          instruction: Schema.Union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          QueryWithdrawableAmountsResponseSchema,
          QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instruction: CancelInstructionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancelBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('QUERY_RECENT_INSTRUCTIONS'),
          instruction: QueryRecentInstructionsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instruction: InternalPositionTransferInstructionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instruction: InternalCashTransferInstructionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Restrictions: t.procedure
    .output(Schema.toStandardSchemaV1(CSVResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1RestrictionsVerify: t.procedure
    .output(Schema.toStandardSchemaV1(CSVResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1SsoBrowserSessions: t.procedure
    .output(Schema.toStandardSchemaV1(CreateBrowserSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1SsoSessions: t.procedure
    .output(Schema.toStandardSchemaV1(CreateSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Statements: t.procedure
    .input(Schema.toStandardSchemaV1(StmtRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStatementsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(TaxFormRequestSchema))
    .output(Schema.toStandardSchemaV1(TaxFormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxVouchers: t.procedure
    .input(Schema.toStandardSchemaV1(TaxVoucherJWTListWrapperSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(TaxVoucherDTOSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TradeConfirmations: t.procedure
    .input(Schema.toStandardSchemaV1(TradeConfirmationRequestSchema))
    .output(Schema.toStandardSchemaV1(TradeConfirmationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionV2Schema,
            DwacInstructionV2Schema,
            ComplexAssetTransferInstructionV2Schema,
            ExternalPositionTransferV2Schema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          type: Schema.Literals(['response', 'update']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AmRequestStatusResponseSchema, StatusResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AmRequestStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsLoginMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ loginMessageRequest: LoginMessageRequestSchema })),
    )
    .output(Schema.toStandardSchemaV1(LoginMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountStatusRequest: AccountStatusRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStatusBulkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdKyc: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Au10TixDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdLoginMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, type: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ClientInstructionsClientInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          clientInstructionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          InstructionPollingResponseSchema,
          InstructionResponseSchema,
          QueryRecentInstructionResponseSchema,
          DepositFundsPollingResponseSchema,
          QueryIRAContributionsResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EchoHttps: t.procedure
    .output(Schema.toStandardSchemaV1(EchoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EnumerationsComplexAssetTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBrokerListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EnumerationsEnumerationType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enumeration: EnumerationTypeSchema,
          currency: Schema.optionalKey(Schema.String),
          ibEntity: Schema.optionalKey(Schema.String),
          mdStatusNonPro: Schema.optionalKey(Schema.String),
          'form-number': Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(
            Schema.Literals([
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
          accountId: Schema.optionalKey(Schema.String),
          userName: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          citizenship: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnumerationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Forms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formNo: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          getDocs: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          projection: Schema.Literals(['PAYLOAD', 'DOCS', 'NONE']).pipe(
            Schema.withDecodingDefault(Effect.succeed('NONE')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1FormsRequiredForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ requiredFormsRequest: RequiredFormsRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequiredFormsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionSetsInstructionSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionSetId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionsInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          InstructionPollingResponseSchema,
          InstructionResponseSchema,
          QueryRecentInstructionResponseSchema,
          DepositFundsPollingResponseSchema,
          QueryIRAContributionsResponseSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ParticipatingBanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetParticipatingListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Requests: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ requestDetails: RequestDetailsRequestSchema })),
    )
    .output(Schema.toStandardSchemaV1(RequestDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['U1000000'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountRestrictionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterRestrictionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          listId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(2147483647n),
            )
            .annotate({ jsonSchemaExamples: [2001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsListsIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterListIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestriction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestrictionDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestrictionScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestrictionScopeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          userName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRestrictionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1StatementsAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAvailableStmtDatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxDocumentsAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }),
          year: Schema.String.annotate({ jsonSchemaExamples: ['2024'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAvailableTaxFormsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersActiveCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CountrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersDividends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custAcctId: Schema.String,
          year: Schema.String,
          countryCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DividendDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersYears: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [2023] }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaxVoucherDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TradeConfirmationsAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAvailableTradeConfirmationDatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ValidationsUsernamesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserNameAvailableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
