import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(ProcessorAuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorAuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorAccountGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorAccountGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorAccountGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsHoldingsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorInvestmentsHoldingsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorInvestmentsHoldingsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsAuthGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorInvestmentsAuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorInvestmentsAuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorInvestmentsTransactionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorInvestmentsTransactionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorInvestmentsTransactionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTransactionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTransactionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsSync: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTransactionsSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTransactionsSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTransactionsRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTransactionsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTransactionsRecurringGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTransactionsRecurringGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTransactionsRecurringGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalEvaluate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalEvaluateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalDecisionReport: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalDecisionReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalReturnReport: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalReturnReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalPrepare: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalPrepareRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalPrepareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBankTransferCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorBankTransferCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorLiabilitiesGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorLiabilitiesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorLiabilitiesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorIdentityGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorIdentityGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityMatch: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorIdentityMatchRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorIdentityMatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBalanceGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorBalanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorBalanceGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenPermissionsSet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTokenPermissionsSetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenPermissionsSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenPermissionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTokenPermissionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenPermissionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenWebhookUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTokenWebhookUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenWebhookUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorStripeBankAccountTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorApexProcessorTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
