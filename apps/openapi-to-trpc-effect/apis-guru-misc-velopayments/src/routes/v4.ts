import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ChallengeV4Schema,
  CompanyV4Schema,
  CreatePayeesCSVResponseV4Schema,
  CreatePayeesRequestV4Schema,
  GetFundingsResponseSchema,
  GetPaymentsForPayoutResponseV4Schema,
  GetPayoutStatisticsSchema,
  GetPayoutsResponseSchema,
  IndividualV4Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV4Schema,
  PagedPayeeResponseV4Schema,
  PayeeAddressV4Schema,
  PayeeDeltaResponseV4Schema,
  PayeeDetailResponseV4Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentDeltaResponseSchema,
  PaymentResponseV4Schema,
  QueryBatchResponseV4Schema,
  WatchlistStatusV3Schema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Payees: t.procedure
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
          ofacStatus: Schema.optionalKey(OfacStatusV4Schema),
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
    .output(Schema.toStandardSchemaV1(PagedPayeeResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Payees: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePayeesRequestV4Schema))
    .output(Schema.toStandardSchemaV1(CreatePayeesCSVResponseV4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesBatchBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(QueryBatchResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesDeltas: t.procedure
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
    .output(Schema.toStandardSchemaV1(PayeeDeltaResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayorsPayorIdInvitationStatus: t.procedure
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
    .output(Schema.toStandardSchemaV1(PagedPayeeInvitationStatusResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayeeId: t.procedure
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
    .output(Schema.toStandardSchemaV1(PayeeDetailResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PayeesPayeeId: t.procedure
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
  postV4PayeesPayeeIdInvite: t.procedure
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
  postV4PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
          address: Schema.optionalKey(PayeeAddressV4Schema),
          challenge: Schema.optionalKey(ChallengeV4Schema),
          company: Schema.optionalKey(CompanyV4Schema),
          contactSmsNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
              description:
                'The phone number of a device that the payee wishes to receive sms messages on\n',
              jsonSchemaExamples: ['11235555555'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
          ),
          individual: Schema.optionalKey(IndividualV4Schema),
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
  postV4PayeesPayeeIdRemoteIdUpdate: t.procedure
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
  getV4PaymentauditFundings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          sourceAccountName: Schema.optionalKey(Schema.String),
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
    .output(Schema.toStandardSchemaV1(GetFundingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorName: Schema.optionalKey(Schema.String),
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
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
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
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
          railsId: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
          ),
          postInstructFxStatus: Schema.optionalKey(
            Schema.Literals([
              'ANY',
              'INITIATED',
              'CANCELLED',
              'EXECUTED',
              'COMPLETED',
              'RETURNED',
              'RESUBMITTED',
              'REFUNDED',
            ]),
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
    .output(Schema.toStandardSchemaV1(ListPaymentsResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.String.check(Schema.isUUID()),
          sensitive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPayoutStatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
          fromPayorName: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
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
    .output(Schema.toStandardSchemaV1(GetPayoutsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.check(Schema.isUUID()),
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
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
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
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
    .output(Schema.toStandardSchemaV1(GetPaymentsForPayoutResponseV4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditTransactions: t.procedure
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
          include: Schema.optionalKey(Schema.Literals(['payorOnly', 'payorAndDescendants'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentsDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentDeltaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
