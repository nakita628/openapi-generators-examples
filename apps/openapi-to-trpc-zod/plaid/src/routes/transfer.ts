import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(TransferGetRequestSchema)
    .output(TransferGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringGet: t.procedure
    .input(TransferRecurringGetRequestSchema)
    .output(TransferRecurringGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferAuthorizationCreate: t.procedure
    .input(TransferAuthorizationCreateRequestSchema)
    .output(TransferAuthorizationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferAuthorizationCancel: t.procedure
    .input(TransferAuthorizationCancelRequestSchema)
    .output(TransferAuthorizationCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferBalanceGet: t.procedure
    .input(TransferBalanceGetRequestSchema)
    .output(TransferBalanceGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCapabilitiesGet: t.procedure
    .input(TransferCapabilitiesGetRequestSchema)
    .output(TransferCapabilitiesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferConfigurationGet: t.procedure
    .input(TransferConfigurationGetRequestSchema)
    .output(TransferConfigurationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerGet: t.procedure
    .input(TransferLedgerGetRequestSchema)
    .output(TransferLedgerGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerDistribute: t.procedure
    .input(TransferLedgerDistributeRequestSchema)
    .output(TransferLedgerDistributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerDeposit: t.procedure
    .input(TransferLedgerDepositRequestSchema)
    .output(TransferLedgerDepositResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerWithdraw: t.procedure
    .input(TransferLedgerWithdrawRequestSchema)
    .output(TransferLedgerWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorFundingAccountUpdate: t.procedure
    .input(TransferOriginatorFundingAccountUpdateRequestSchema)
    .output(TransferOriginatorFundingAccountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorFundingAccountCreate: t.procedure
    .input(TransferOriginatorFundingAccountCreateRequestSchema)
    .output(TransferOriginatorFundingAccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferMetricsGet: t.procedure
    .input(TransferMetricsGetRequestSchema)
    .output(TransferMetricsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCreate: t.procedure
    .input(TransferCreateRequestSchema)
    .output(TransferCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringCreate: t.procedure
    .input(TransferRecurringCreateRequestSchema)
    .output(TransferRecurringCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferList: t.procedure
    .input(TransferListRequestSchema)
    .output(TransferListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringList: t.procedure
    .input(TransferRecurringListRequestSchema)
    .output(TransferRecurringListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferCancel: t.procedure
    .input(TransferCancelRequestSchema)
    .output(TransferCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRecurringCancel: t.procedure
    .input(TransferRecurringCancelRequestSchema)
    .output(TransferRecurringCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferEventList: t.procedure
    .input(TransferEventListRequestSchema)
    .output(TransferEventListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferLedgerEventList: t.procedure
    .input(TransferLedgerEventListRequestSchema)
    .output(TransferLedgerEventListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferEventSync: t.procedure
    .input(TransferEventSyncRequestSchema)
    .output(TransferEventSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferSweepGet: t.procedure
    .input(TransferSweepGetRequestSchema)
    .output(TransferSweepGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferSweepList: t.procedure
    .input(TransferSweepListRequestSchema)
    .output(TransferSweepListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferMigrateAccount: t.procedure
    .input(TransferMigrateAccountRequestSchema)
    .output(TransferMigrateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferIntentCreate: t.procedure
    .input(TransferIntentCreateRequestSchema)
    .output(TransferIntentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferIntentGet: t.procedure
    .input(TransferIntentGetRequestSchema)
    .output(TransferIntentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRepaymentList: t.procedure
    .input(TransferRepaymentListRequestSchema)
    .output(TransferRepaymentListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRepaymentReturnList: t.procedure
    .input(TransferRepaymentReturnListRequestSchema)
    .output(TransferRepaymentReturnListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformRequirementSubmit: t.procedure
    .input(TransferPlatformRequirementSubmitRequestSchema)
    .output(TransferPlatformRequirementSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorCreate: t.procedure
    .input(TransferOriginatorCreateRequestSchema)
    .output(TransferOriginatorCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferQuestionnaireCreate: t.procedure
    .input(TransferQuestionnaireCreateRequestSchema)
    .output(TransferQuestionnaireCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferDiligenceSubmit: t.procedure
    .input(TransferDiligenceSubmitRequestSchema)
    .output(TransferDiligenceSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferDiligenceDocumentUpload: t.procedure
    .input(TransferDiligenceDocumentUploadRequestSchema)
    .output(TransferDiligenceDocumentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorGet: t.procedure
    .input(TransferOriginatorGetRequestSchema)
    .output(TransferOriginatorGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferOriginatorList: t.procedure
    .input(TransferOriginatorListRequestSchema)
    .output(TransferOriginatorListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundCreate: t.procedure
    .input(TransferRefundCreateRequestSchema)
    .output(TransferRefundCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferReturnRecover: t.procedure
    .input(TransferReturnRecoverRequestSchema)
    .output(TransferReturnRecoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundGet: t.procedure
    .input(TransferRefundGetRequestSchema)
    .output(TransferRefundGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferRefundCancel: t.procedure
    .input(TransferRefundCancelRequestSchema)
    .output(TransferRefundCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformOriginatorCreate: t.procedure
    .input(TransferPlatformOriginatorCreateRequestSchema)
    .output(TransferPlatformOriginatorCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransferPlatformPersonCreate: t.procedure
    .input(TransferPlatformPersonCreateRequestSchema)
    .output(TransferPlatformPersonCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
