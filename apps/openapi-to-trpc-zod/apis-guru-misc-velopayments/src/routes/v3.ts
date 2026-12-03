import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        payorId: z.uuid(),
        watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
        disabled: z.boolean().exactOptional(),
        onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
        email: z
          .email()
          .meta({ examples: ['bob@example.com'] })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ examples: ['Bob Smith'] })
          .exactOptional(),
        remoteId: z
          .string()
          .meta({ examples: ['remoteId123'] })
          .exactOptional(),
        payeeType: PayeeType2Schema.exactOptional(),
        payeeCountry: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('displayName:asc')
          .meta({ examples: ['displayName:asc'] })
          .exactOptional(),
      }),
    )
    .output(PagedPayeeResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payees: t.procedure
    .input(CreatePayeesRequestV3Schema)
    .output(CreatePayeesCSVResponseV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesBatchBatchId: t.procedure
    .input(z.object({ batchId: z.uuid() }))
    .output(QueryBatchResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesDeltas: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .int32()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(PayeeDeltaResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayorsPayorIdInvitationStatus: t.procedure
    .input(
      z.object({
        payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        payeeId: z
          .uuid()
          .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
          .exactOptional(),
        invitationStatus: InvitationStatusV4Schema.exactOptional(),
        page: z
          .int32()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
      }),
    )
    .output(PagedPayeeInvitationStatusResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayeeId: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(PayeeDetailResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayeesPayeeId: t.procedure
    .input(
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdInvite: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        address: PayeeAddressV3Schema.exactOptional(),
        challenge: ChallengeV3Schema.exactOptional(),
        company: CompanyV3Schema.exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({ examples: ['bob@example.com'] })
          .exactOptional(),
        individual: IndividualV3Schema.exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
            examples: ['en-US'],
          })
          .exactOptional(),
        payeeType: PayeeTypeEnumSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdRemoteIdUpdate: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        remoteId: z
          .string()
          .min(1)
          .max(100)
          .meta({ examples: ['remoteId123'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayments: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        payorName: z.string().exactOptional(),
        remoteId: z.string().exactOptional(),
        status: z
          .enum([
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
          ])
          .exactOptional(),
        sourceAccountName: z.string().exactOptional(),
        sourceAmountFrom: z.int32().exactOptional(),
        sourceAmountTo: z.int32().exactOptional(),
        sourceCurrency: z.string().exactOptional(),
        paymentAmountFrom: z.int32().exactOptional(),
        paymentAmountTo: z.int32().exactOptional(),
        paymentCurrency: z.string().exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        paymentMemo: z.string().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(ListPaymentsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPaymentsPaymentId: t.procedure
    .input(z.object({ paymentId: z.uuid(), sensitive: z.boolean().exactOptional() }))
    .output(PaymentResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayouts: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        payoutMemo: z.string().exactOptional(),
        status: z
          .enum([
            'ACCEPTED',
            'REJECTED',
            'SUBMITTED',
            'QUOTED',
            'INSTRUCTED',
            'COMPLETED',
            'INCOMPLETE',
            'CONFIRMED',
            'WITHDRAWN',
          ])
          .exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GetPayoutsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayoutsPayoutId: t.procedure
    .input(
      z.object({
        payoutId: z.uuid(),
        remoteId: z.string().exactOptional(),
        status: z
          .enum([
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
          ])
          .exactOptional(),
        sourceAmountFrom: z.int32().exactOptional(),
        sourceAmountTo: z.int32().exactOptional(),
        paymentAmountFrom: z.int32().exactOptional(),
        paymentAmountTo: z.int32().exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(GetPaymentsForPayoutResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditTransactions: t.procedure
    .input(
      z.object({
        payorId: z.uuid().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payouts: t.procedure.input(CreatePayoutRequestV3Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3PayoutsPayoutId: t.procedure
    .input(z.object({ payoutId: z.uuid() }))
    .output(PayoutSummaryResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutId: t.procedure
    .input(
      z.object({
        payoutId: z.uuid(),
        fxRateDegredationThresholdPercentage: z
          .float32()
          .meta({
            description: 'Halt instruction if the FX rates have become worse since the last quote',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutId: t.procedure.input(z.object({ payoutId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3PayoutsPayoutIdPayments: t.procedure
    .input(
      z.object({
        payoutId: z.uuid(),
        status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']).exactOptional(),
        remoteId: z.string().exactOptional(),
        payorPaymentId: z.string().exactOptional(),
        sourceAccountName: z.string().exactOptional(),
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE']).exactOptional(),
        paymentMemo: z.string().exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        page: z.int32().default(1).exactOptional(),
      }),
    )
    .output(PagedPaymentsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdQuote: t.procedure
    .input(z.object({ payoutId: z.uuid() }))
    .output(QuoteResponseV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdSchedule: t.procedure
    .input(
      z.object({
        payoutId: z.uuid(),
        notificationsEnabled: z
          .boolean()
          .meta({
            description:
              'Flag to indicate whether to receive notifications when scheduled payout is processed',
          }),
        scheduledFor: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
            examples: ['2025-01-01T10:00:00Z'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutIdSchedule: t.procedure
    .input(z.object({ payoutId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccounts: t.procedure
    .input(
      z.object({
        physicalAccountName: z.string().exactOptional(),
        physicalAccountId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        fundingAccountId: z.uuid().exactOptional(),
        includeUserDeleted: z.string().exactOptional(),
        type: SourceAccountTypeV3Schema.exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z
          .string()
          .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
          .default('fundingRef:asc')
          .exactOptional(),
      }),
    )
    .output(ListSourceAccountResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccountsSourceAccountId: t.procedure
    .input(z.object({ sourceAccountId: z.uuid() }))
    .output(SourceAccountResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SourceAccountsSourceAccountId: t.procedure
    .input(z.object({ sourceAccountId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9999999999n))
          .meta({ description: 'Amount to fund in minor units' }),
        fundingAccountId: z.uuid().meta({ description: 'The funding account id' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdNotifications: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        minimumBalance: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9999999999n))
          .meta({
            description: 'Amount to set as minimum balance for notifications in minor units',
            examples: [10000000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9999999999n))
          .meta({ description: 'Amount to transfer, in minor units' }),
        currency: z
          .string()
          .regex(/^[A-Z]{3}$/)
          .length(3)
          .meta({
            description:
              'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
            examples: ['USD'],
          }),
        toSourceAccountId: z
          .uuid()
          .meta({ description: "The 'to' source account id, which will be credited" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
