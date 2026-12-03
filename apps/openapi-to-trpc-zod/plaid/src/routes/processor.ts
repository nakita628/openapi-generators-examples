import { initTRPC, TRPCError } from '@trpc/server'
import {
  ProcessorAccountGetRequestSchema,
  ProcessorAccountGetResponseSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorIdentityMatchRequestSchema,
  ProcessorIdentityMatchResponseSchema,
  ProcessorInvestmentsAuthGetRequestSchema,
  ProcessorInvestmentsAuthGetResponseSchema,
  ProcessorInvestmentsHoldingsGetRequestSchema,
  ProcessorInvestmentsHoldingsGetResponseSchema,
  ProcessorInvestmentsTransactionsGetRequestSchema,
  ProcessorInvestmentsTransactionsGetResponseSchema,
  ProcessorLiabilitiesGetRequestSchema,
  ProcessorLiabilitiesGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalPrepareRequestSchema,
  ProcessorSignalPrepareResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
  ProcessorTokenPermissionsGetRequestSchema,
  ProcessorTokenPermissionsGetResponseSchema,
  ProcessorTokenPermissionsSetRequestSchema,
  ProcessorTokenPermissionsSetResponseSchema,
  ProcessorTokenWebhookUpdateRequestSchema,
  ProcessorTokenWebhookUpdateResponseSchema,
  ProcessorTransactionsGetRequestSchema,
  ProcessorTransactionsGetResponseSchema,
  ProcessorTransactionsRecurringGetRequestSchema,
  ProcessorTransactionsRecurringGetResponseSchema,
  ProcessorTransactionsRefreshRequestSchema,
  ProcessorTransactionsRefreshResponseSchema,
  ProcessorTransactionsSyncRequestSchema,
  ProcessorTransactionsSyncResponseSchema,
} from '../components'

const t = initTRPC.create()

export const processorRouter = t.router({
  postProcessorAuthGet: t.procedure
    .input(ProcessorAuthGetRequestSchema)
    .output(ProcessorAuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorAccountGet: t.procedure
    .input(ProcessorAccountGetRequestSchema)
    .output(ProcessorAccountGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsHoldingsGet: t.procedure
    .input(ProcessorInvestmentsHoldingsGetRequestSchema)
    .output(ProcessorInvestmentsHoldingsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsAuthGet: t.procedure
    .input(ProcessorInvestmentsAuthGetRequestSchema)
    .output(ProcessorInvestmentsAuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsTransactionsGet: t.procedure
    .input(ProcessorInvestmentsTransactionsGetRequestSchema)
    .output(ProcessorInvestmentsTransactionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsGet: t.procedure
    .input(ProcessorTransactionsGetRequestSchema)
    .output(ProcessorTransactionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsSync: t.procedure
    .input(ProcessorTransactionsSyncRequestSchema)
    .output(ProcessorTransactionsSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsRefresh: t.procedure
    .input(ProcessorTransactionsRefreshRequestSchema)
    .output(ProcessorTransactionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsRecurringGet: t.procedure
    .input(ProcessorTransactionsRecurringGetRequestSchema)
    .output(ProcessorTransactionsRecurringGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalEvaluate: t.procedure
    .input(ProcessorSignalEvaluateRequestSchema)
    .output(ProcessorSignalEvaluateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalDecisionReport: t.procedure
    .input(ProcessorSignalDecisionReportRequestSchema)
    .output(ProcessorSignalDecisionReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalReturnReport: t.procedure
    .input(ProcessorSignalReturnReportRequestSchema)
    .output(ProcessorSignalReturnReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalPrepare: t.procedure
    .input(ProcessorSignalPrepareRequestSchema)
    .output(ProcessorSignalPrepareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBankTransferCreate: t.procedure
    .input(ProcessorBankTransferCreateRequestSchema)
    .output(ProcessorBankTransferCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorLiabilitiesGet: t.procedure
    .input(ProcessorLiabilitiesGetRequestSchema)
    .output(ProcessorLiabilitiesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityGet: t.procedure
    .input(ProcessorIdentityGetRequestSchema)
    .output(ProcessorIdentityGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityMatch: t.procedure
    .input(ProcessorIdentityMatchRequestSchema)
    .output(ProcessorIdentityMatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBalanceGet: t.procedure
    .input(ProcessorBalanceGetRequestSchema)
    .output(ProcessorBalanceGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenCreate: t.procedure
    .input(ProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenPermissionsSet: t.procedure
    .input(ProcessorTokenPermissionsSetRequestSchema)
    .output(ProcessorTokenPermissionsSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenPermissionsGet: t.procedure
    .input(ProcessorTokenPermissionsGetRequestSchema)
    .output(ProcessorTokenPermissionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenWebhookUpdate: t.procedure
    .input(ProcessorTokenWebhookUpdateRequestSchema)
    .output(ProcessorTokenWebhookUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorStripeBankAccountTokenCreate: t.procedure
    .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
    .output(ProcessorStripeBankAccountTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorApexProcessorTokenCreate: t.procedure
    .input(ProcessorApexProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
