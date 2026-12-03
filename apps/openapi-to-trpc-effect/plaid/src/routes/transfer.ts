import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TransferAuthorizationCancelRequestSchema,
  TransferAuthorizationCancelResponseSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferBalanceGetRequestSchema,
  TransferBalanceGetResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferConfigurationGetRequestSchema,
  TransferConfigurationGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferDiligenceDocumentUploadRequestSchema,
  TransferDiligenceDocumentUploadResponseSchema,
  TransferDiligenceSubmitRequestSchema,
  TransferDiligenceSubmitResponseSchema,
  TransferEventListRequestSchema,
  TransferEventListResponseSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferGetRequestSchema,
  TransferGetResponseSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferLedgerDepositRequestSchema,
  TransferLedgerDepositResponseSchema,
  TransferLedgerDistributeRequestSchema,
  TransferLedgerDistributeResponseSchema,
  TransferLedgerEventListRequestSchema,
  TransferLedgerEventListResponseSchema,
  TransferLedgerGetRequestSchema,
  TransferLedgerGetResponseSchema,
  TransferLedgerWithdrawRequestSchema,
  TransferLedgerWithdrawResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMetricsGetRequestSchema,
  TransferMetricsGetResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorFundingAccountCreateRequestSchema,
  TransferOriginatorFundingAccountCreateResponseSchema,
  TransferOriginatorFundingAccountUpdateRequestSchema,
  TransferOriginatorFundingAccountUpdateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferPlatformOriginatorCreateRequestSchema,
  TransferPlatformOriginatorCreateResponseSchema,
  TransferPlatformPersonCreateRequestSchema,
  TransferPlatformPersonCreateResponseSchema,
  TransferPlatformRequirementSubmitRequestSchema,
  TransferPlatformRequirementSubmitResponseSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCancelResponseSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringCreateResponseSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringGetResponseSchema,
  TransferRecurringListRequestSchema,
  TransferRecurringListResponseSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferReturnRecoverRequestSchema,
  TransferReturnRecoverResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const transferRouter = t.router({
  postTransferGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRecurringGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRecurringGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferAuthorizationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferAuthorizationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferAuthorizationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferAuthorizationCancel: t.procedure
    .input(Schema.toStandardSchemaV1(TransferAuthorizationCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferAuthorizationCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferBalanceGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferBalanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferBalanceGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCapabilitiesGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferCapabilitiesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferCapabilitiesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferConfigurationGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferConfigurationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferConfigurationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferLedgerGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferLedgerGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerDistribute: t.procedure
    .input(Schema.toStandardSchemaV1(TransferLedgerDistributeRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferLedgerDistributeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerDeposit: t.procedure
    .input(Schema.toStandardSchemaV1(TransferLedgerDepositRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferLedgerDepositResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerWithdraw: t.procedure
    .input(Schema.toStandardSchemaV1(TransferLedgerWithdrawRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferLedgerWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorFundingAccountUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferOriginatorFundingAccountUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferOriginatorFundingAccountUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorFundingAccountCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferOriginatorFundingAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferOriginatorFundingAccountCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferMetricsGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferMetricsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferMetricsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRecurringCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRecurringCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRecurringListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRecurringListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCancel: t.procedure
    .input(Schema.toStandardSchemaV1(TransferCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringCancel: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRecurringCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRecurringCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferEventList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferEventListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferEventListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerEventList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferLedgerEventListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferLedgerEventListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferEventSync: t.procedure
    .input(Schema.toStandardSchemaV1(TransferEventSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferEventSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferSweepGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferSweepGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferSweepGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferSweepList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferSweepListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferSweepListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferMigrateAccount: t.procedure
    .input(Schema.toStandardSchemaV1(TransferMigrateAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferMigrateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferIntentCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferIntentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferIntentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferIntentGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferIntentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferIntentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRepaymentList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRepaymentListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRepaymentListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRepaymentReturnList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRepaymentReturnListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRepaymentReturnListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformRequirementSubmit: t.procedure
    .input(Schema.toStandardSchemaV1(TransferPlatformRequirementSubmitRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferPlatformRequirementSubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferOriginatorCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferOriginatorCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferQuestionnaireCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferQuestionnaireCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferQuestionnaireCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferDiligenceSubmit: t.procedure
    .input(Schema.toStandardSchemaV1(TransferDiligenceSubmitRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferDiligenceSubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferDiligenceDocumentUpload: t.procedure
    .input(Schema.toStandardSchemaV1(TransferDiligenceDocumentUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferDiligenceDocumentUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferOriginatorGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferOriginatorGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorList: t.procedure
    .input(Schema.toStandardSchemaV1(TransferOriginatorListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferOriginatorListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRefundCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRefundCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferReturnRecover: t.procedure
    .input(Schema.toStandardSchemaV1(TransferReturnRecoverRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferReturnRecoverResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundGet: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRefundGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRefundGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundCancel: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRefundCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferRefundCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformOriginatorCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferPlatformOriginatorCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferPlatformOriginatorCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformPersonCreate: t.procedure
    .input(Schema.toStandardSchemaV1(TransferPlatformPersonCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferPlatformPersonCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
