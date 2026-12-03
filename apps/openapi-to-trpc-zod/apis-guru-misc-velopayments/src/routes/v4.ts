import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        ofacStatus: OfacStatusV4Schema.exactOptional(),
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
    .output(PagedPayeeResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Payees: t.procedure
    .input(CreatePayeesRequestV4Schema)
    .output(CreatePayeesCSVResponseV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesBatchBatchId: t.procedure
    .input(z.object({ batchId: z.uuid() }))
    .output(QueryBatchResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesDeltas: t.procedure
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
    .output(PayeeDeltaResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayorsPayorIdInvitationStatus: t.procedure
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
    .output(PagedPayeeInvitationStatusResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayeeId: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(PayeeDetailResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PayeesPayeeId: t.procedure
    .input(
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PayeesPayeeIdInvite: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        address: PayeeAddressV4Schema.exactOptional(),
        challenge: ChallengeV4Schema.exactOptional(),
        company: CompanyV4Schema.exactOptional(),
        contactSmsNumber: z
          .string()
          .regex(/^\+[1-9]\d{1,14}$/)
          .meta({
            description:
              'The phone number of a device that the payee wishes to receive sms messages on\n',
            examples: ['11235555555'],
          })
          .exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({ examples: ['bob@example.com'] })
          .exactOptional(),
        individual: IndividualV4Schema.exactOptional(),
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
  postV4PayeesPayeeIdRemoteIdUpdate: t.procedure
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
  getV4PaymentauditFundings: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        sourceAccountName: z.string().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GetFundingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayments: t.procedure
    .input(
      z.object({
        payeeId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        payorName: z.string().exactOptional(),
        remoteId: z.string().exactOptional(),
        remoteSystemId: z.string().exactOptional(),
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
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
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
        railsId: z.string().exactOptional(),
        scheduledForDateFrom: z.iso.date().exactOptional(),
        scheduledForDateTo: z.iso.date().exactOptional(),
        scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
        postInstructFxStatus: z
          .enum([
            'ANY',
            'INITIATED',
            'CANCELLED',
            'EXECUTED',
            'COMPLETED',
            'RETURNED',
            'RESUBMITTED',
            'REFUNDED',
          ])
          .exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(ListPaymentsResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPaymentsPaymentId: t.procedure
    .input(z.object({ paymentId: z.uuid(), sensitive: z.boolean().exactOptional() }))
    .output(PaymentResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutStatistics: t.procedure
    .input(z.object({ payorId: z.uuid().exactOptional() }))
    .output(GetPayoutStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayouts: t.procedure
    .input(
      z.object({
        payorId: z.uuid().exactOptional(),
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
        fromPayorName: z.string().exactOptional(),
        scheduledForDateFrom: z.iso.date().exactOptional(),
        scheduledForDateTo: z.iso.date().exactOptional(),
        scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GetPayoutsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutsPayoutId: t.procedure
    .input(
      z.object({
        payoutId: z.uuid(),
        remoteId: z.string().exactOptional(),
        remoteSystemId: z.string().exactOptional(),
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
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.boolean().exactOptional(),
      }),
    )
    .output(GetPaymentsForPayoutResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditTransactions: t.procedure
    .input(
      z.object({
        payorId: z.uuid().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        include: z.enum(['payorOnly', 'payorAndDescendants']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentsDeltas: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(PaymentDeltaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
