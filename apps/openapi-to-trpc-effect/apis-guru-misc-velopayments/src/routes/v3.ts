import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ChallengeV3Schema,
  CompanyV3Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesRequestV3Schema,
  CreatePayoutRequestV3Schema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPayoutsResponseV3Schema,
  IndividualV3Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV3Schema,
  ListSourceAccountResponseV3Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeResponseV3Schema,
  PagedPaymentsResponseV3Schema,
  PayeeAddressV3Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDetailResponseV3Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentResponseV3Schema,
  PayoutSummaryResponseV3Schema,
  QueryBatchResponseV3Schema,
  QuoteResponseV3Schema,
  SourceAccountResponseV3Schema,
  SourceAccountTypeV3Schema,
  WatchlistStatusV3Schema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Payees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          watchlistStatus: Schema.optionalKey(WatchlistStatusV3Schema),
          disabled: Schema.optionalKey(Schema.Boolean),
          onboardedStatus: Schema.optionalKey(OnboardedStatusV4Schema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bob Smith'] }),
          ),
          remoteId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['remoteId123'] }),
          ),
          payeeType: Schema.optionalKey(PayeeType2Schema),
          payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/))
            .pipe(Schema.withDecodingDefault(Effect.succeed('displayName:asc')))
            .annotate({ jsonSchemaExamples: ['displayName:asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedPayeeResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payees: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePayeesRequestV3Schema))
    .output(Schema.toStandardSchemaV1(CreatePayeesCSVResponseV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesBatchBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(QueryBatchResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayeeDeltaResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayorsPayorIdInvitationStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
          payeeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
            }),
          ),
          invitationStatus: Schema.optionalKey(InvitationStatusV4Schema),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedPayeeInvitationStatusResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
          sensitive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayeeDetailResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayeesPayeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
          payorId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
          address: Schema.optionalKey(PayeeAddressV3Schema),
          challenge: Schema.optionalKey(ChallengeV3Schema),
          company: Schema.optionalKey(CompanyV3Schema),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
          ),
          individual: Schema.optionalKey(IndividualV3Schema),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
              jsonSchemaExamples: ['en-US'],
            }),
          ),
          payeeType: Schema.optionalKey(PayeeTypeEnumSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdRemoteIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
          payorId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
          remoteId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['remoteId123'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorName: Schema.optionalKey(Schema.String),
          remoteId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          sourceAccountName: Schema.optionalKey(Schema.String),
          sourceAmountFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sourceAmountTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sourceCurrency: Schema.optionalKey(Schema.String),
          paymentAmountFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          paymentAmountTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          paymentCurrency: Schema.optionalKey(Schema.String),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          paymentMemo: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
          sensitive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPaymentsResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.String.check(Schema.isUUID()),
          sensitive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          payoutMemo: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'REJECTED',
              'SUBMITTED',
              'QUOTED',
              'INSTRUCTED',
              'COMPLETED',
              'INCOMPLETE',
              'CONFIRMED',
              'WITHDRAWN',
            ]),
          ),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPayoutsResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.check(Schema.isUUID()),
          remoteId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          sourceAmountFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sourceAmountTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          paymentAmountFrom: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          paymentAmountTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
          sensitive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPaymentsForPayoutResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payouts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePayoutRequestV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PayoutSummaryResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.check(Schema.isUUID()),
          fxRateDegredationThresholdPercentage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Halt instruction if the FX rates have become worse since the last quote',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayoutsPayoutIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(
            Schema.Literals(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']),
          ),
          remoteId: Schema.optionalKey(Schema.String),
          payorPaymentId: Schema.optionalKey(Schema.String),
          sourceAccountName: Schema.optionalKey(Schema.String),
          transmissionType: Schema.optionalKey(Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
          paymentMemo: Schema.optionalKey(Schema.String),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedPaymentsResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteResponseV3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.check(Schema.isUUID()),
          notificationsEnabled: Schema.Boolean.annotate({
            description:
              'Flag to indicate whether to receive notifications when scheduled payout is processed',
          }),
          scheduledFor: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
            jsonSchemaExamples: ['2025-01-01T10:00:00Z'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          physicalAccountName: Schema.optionalKey(Schema.String),
          physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          includeUserDeleted: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(SourceAccountTypeV3Schema),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.String.check(
            Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('fundingRef:asc'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSourceAccountResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccountsSourceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceAccountResponseV3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SourceAccountsSourceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAccountId: Schema.String.check(Schema.isUUID()),
          amount: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(9999999999n),
            )
            .annotate({ description: 'Amount to fund in minor units' }),
          fundingAccountId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The funding account id',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAccountId: Schema.String.check(Schema.isUUID()),
          minimumBalance: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(9999999999n),
            )
            .annotate({
              description: 'Amount to set as minimum balance for notifications in minor units',
              jsonSchemaExamples: [10000000],
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAccountId: Schema.String.check(Schema.isUUID()),
          amount: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(9999999999n),
            )
            .annotate({ description: 'Amount to transfer, in minor units' }),
          currency: Schema.String.check(
            Schema.isPattern(/^[A-Z]{3}$/),
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ).annotate({
            description:
              'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
            jsonSchemaExamples: ['USD'],
          }),
          toSourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
            description: "The 'to' source account id, which will be credited",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
